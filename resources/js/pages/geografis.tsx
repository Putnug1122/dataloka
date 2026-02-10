import { useEffect, useRef, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Search,
  X,
  Layers,
  MapPin,
  Globe,
  Hospital,
  MountainIcon,
  School,
  Settings2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/header";

// Types
interface DataLayer {
  id: string;
  name: string;
  type: string;
  source: string;
  description: string;
  icon: any;
  colorGroups: {
    [key: string]: { name: string; color: string; count: number; values?: string[] };
  };
  searchConfig: {
    placeholder: string;
    searchFields: string[];
    displayFields: string[];
  };
}

interface MapStyle {
  name: string;
  id: string;
  style: any;
}

interface Feature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
  properties: any;
}

/** Escape user content for safe HTML to prevent XSS in map popups */
function escapeHtml(s: unknown): string {
  if (s == null) return "";
  const t = String(s);
  return t
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Layer Configurations
const LAYER_CONFIGS: { [key: string]: DataLayer } = {
  population: {
    id: "population",
    name: "Data Penduduk Desa",
    type: "choropleth",
    source: "/data/lebong.geojson",
    description: "Populasi per Desa",
    icon: Globe,
    colorGroups: {},
    searchConfig: {
      placeholder: "Cari desa...",
      searchFields: ["village", "name"],
      displayFields: ["village", "name"],
    },
  },
  schools: {
    id: "schools",
    name: "Data Sekolah",
    type: "points",
    source: "/api/geografis/schools",
    description: "Distribusi Sekolah",
    icon: School,
    colorGroups: {
      // Grouped to reduce legend/noise: colors are by jenjang-category
      paud: {
        name: "PAUD / Playgroup / TK",
        color: "#F97316",
        count: 0,
        values: ["KB", "TPA", "SPS", "TK", "RA"],
      },
      sd: {
        name: "Setara SD",
        color: "#22C55E",
        count: 0,
        values: ["SD", "MI"],
      },
      smp: {
        name: "Setara SMP",
        color: "#3B82F6",
        count: 0,
        values: ["SMP", "MTs"],
      },
      sma: {
        name: "Setara SMA/SMK",
        color: "#8B5CF6",
        count: 0,
        values: ["SMA", "MA", "SMK"],
      },
      khusus_nonformal: {
        name: "Khusus & Nonformal",
        color: "#64748B",
        count: 0,
        values: ["SLB", "SKB", "PKBM"],
      },
    },
    searchConfig: {
      placeholder: "Cari sekolah...",
      searchFields: ["nama", "npsn", "alamat"],
      displayFields: ["nama", "npsn", "jenjang", "status", "alamat"],
    },
  },
  destinations: {
    id: "destinations",
    name: "Destinasi Wisata",
    type: "points",
    source: "/api/geografis/destinations",
    description: "Tempat Wisata Lebong",
    icon: MountainIcon,
    colorGroups: {
      Alam: { name: "Alam", color: "#4CAF50", count: 0 },
      Buatan: { name: "Buatan", color: "#2196F3", count: 0 },
      Budaya: { name: "Budaya", color: "#FF9800", count: 0 },
      Religi: { name: "Religi", color: "#9C27B0", count: 0 },
    },
    searchConfig: {
      placeholder: "Cari destinasi wisata...",
      searchFields: ["nama", "jenis", "kecamatan", "desa", "kelurahan"],
      displayFields: ["nama", "jenis", "kecamatan", "desa", "kelurahan"],
    },
  },
  faskes: {
    id: "faskes",
    name: "Fasilitas Kesehatan",
    type: "points",
    source: "/api/geografis/faskes",
    description: "Puskesmas dan Rumah Sakit",
    icon: Hospital,
    colorGroups: {
      "Non Rawat Inap": { name: "Non Rawat Inap", color: "#FF6B6B", count: 0 },
      "Rawat Inap": { name: "Rawat Inap", color: "#4ECDC4", count: 0 },
      "Rumah Sakit Umum": {
        name: "Rumah Sakit Umum",
        color: "#45B7D1",
        count: 0,
      },
      "Pedesaan / Non rawat inap": {
        name: "Pedesaan",
        color: "#96CEB4",
        count: 0,
      },
      "Pemerintah" : {name: "Pemerintah", color: "#FFEAA7", count: 0},
    },
    searchConfig: {
      placeholder: "Cari fasilitas kesehatan...",
      searchFields: ["nama", "tipe", "alamat"],
      displayFields: ["nama", "tipe", "alamat"],
    },
  },
};

const DATA_LAYERS: DataLayer[] = Object.values(LAYER_CONFIGS);

const MAP_STYLES: MapStyle[] = [
  {
    name: "Satellite",
    id: "satellite",
    style: {
      version: 8,
      sources: {
        "satellite-tiles": {
          type: "raster",
          tiles: [
            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community",
        },
      },
      layers: [
        {
          id: "satellite-tiles",
          type: "raster",
          source: "satellite-tiles",
          minzoom: 0,
          maxzoom: 19,
        },
      ],
    },
  },
  {
    name: "OpenStreetMap Light",
    id: "osm-light",
    style: {
      version: 8,
      sources: {
        "osm-tiles": {
          type: "raster",
          tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
          tileSize: 256,
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        },
      },
      layers: [
        {
          id: "osm-tiles",
          type: "raster",
          source: "osm-tiles",
          minzoom: 0,
          maxzoom: 19,
        },
      ],
    },
  },
  {
    name: "CartoDB Positron",
    id: "cartodb-positron",
    style: {
      version: 8,
      sources: {
        "cartodb-positron": {
          type: "raster",
          tiles: [
            "https://tiles.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
          ],
          tileSize: 256,
          attribution:
            '© <a href="https://carto.com/attributions">CartoDB</a> contributors',
        },
      },
      layers: [
        {
          id: "cartodb-positron",
          type: "raster",
          source: "cartodb-positron",
          minzoom: 0,
          maxzoom: 19,
        },
      ],
    },
  },
];

// Custom Hook for Map Management
const useMapManager = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const popup = useRef<maplibregl.Popup | null>(null);
  const [hoveredStateId, setHoveredStateId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [layerData, setLayerData] = useState<{ [key: string]: Feature[] }>({});

  const showPopup = (lngLat: maplibregl.LngLat, html: string) => {
    if (popup.current) {
      popup.current.remove();
    }
    popup.current = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 15,
    })
      .setLngLat(lngLat)
      .setHTML(html)
      .addTo(map.current!);

    // Attach click handler for images to open a simple fullscreen modal
    const el = popup.current.getElement();
    el.querySelectorAll<HTMLImageElement>('.geo-photo').forEach((img) => {
      img.onclick = () => {
        const src = img.src;
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.inset = '0';
        overlay.style.background = 'rgba(0,0,0,0.85)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = '9999';
        overlay.style.cursor = 'zoom-out';

        const bigImg = document.createElement('img');
        bigImg.src = src;
        bigImg.alt = img.alt || '';
        bigImg.style.maxWidth = '90%';
        bigImg.style.maxHeight = '90%';
        bigImg.style.borderRadius = '0.5rem';
        bigImg.style.boxShadow = '0 10px 40px rgba(0,0,0,0.6)';

        overlay.appendChild(bigImg);
        overlay.onclick = () => overlay.remove();
        document.body.appendChild(overlay);
      };
    });
  };

  const removePopup = () => {
    if (popup.current) {
      popup.current.remove();
      popup.current = null;
    }
  };

  // Generic data loader
  const loadLayerData = async (layerId: string) => {
    try {
      const config = LAYER_CONFIGS[layerId];
      if (!config) return;

      const response = await fetch(config.source);
      const data = await response.json();
      setLayerData((prev) => ({
        ...prev,
        [layerId]: data.features || [],
      }));
    } catch (error) {
      console.error(`Error loading ${layerId} data:`, error);
    }
  };

  // Load all layer data
  const loadAllLayerData = async () => {
    const loadPromises = Object.keys(LAYER_CONFIGS).map((layerId) =>
      loadLayerData(layerId)
    );
    await Promise.all(loadPromises);
  };

  return {
    mapContainer,
    map,
    popup,
    hoveredStateId,
    setHoveredStateId,
    error,
    setError,
    showPopup,
    removePopup,
    layerData,
    loadLayerData,
    loadAllLayerData,
  };
};

// Layer Management Class
class LayerManager {
  private map: maplibregl.Map;
  private showPopup: (lngLat: maplibregl.LngLat, html: string) => void;
  private removePopup: () => void;
  private hoveredStateId: string | null;
  private setHoveredStateId: (id: string | null) => void;
  private selectedMarkers: { [key: string]: maplibregl.Marker | null } = {};

  constructor(
    map: maplibregl.Map,
    showPopup: (lngLat: maplibregl.LngLat, html: string) => void,
    removePopup: () => void,
    hoveredStateId: string | null,
    setHoveredStateId: (id: string | null) => void
  ) {
    this.map = map;
    this.showPopup = showPopup;
    this.removePopup = removePopup;
    this.hoveredStateId = hoveredStateId;
    this.setHoveredStateId = setHoveredStateId;
  }

  clearAllLayers() {
    const layersToRemove = [
      "lebong-fills",
      "lebong-borders",
      "lebong-boundary",
      "schools-points",
      "destinations-points",
      "faskes-points",
    ];
    layersToRemove.forEach((layerId) => {
      if (this.map.getLayer(layerId)) {
        this.map.removeLayer(layerId);
      }
    });
    const sourcesToRemove = [
      "lebong",
      "schools",
      "destinations",
      "faskes",
      "lebong-boundary",
    ];
    sourcesToRemove.forEach((sourceId) => {
      if (this.map.getSource(sourceId)) {
        this.map.removeSource(sourceId);
      }
    });
    // Remove all selected markers
    Object.values(this.selectedMarkers).forEach((marker) => {
      if (marker) {
        marker.remove();
      }
    });
    this.selectedMarkers = {};
  }

  highlightFeature(feature: Feature, layerId: string) {
    // Remove previous marker for this layer
    if (this.selectedMarkers[layerId]) {
      this.selectedMarkers[layerId]!.remove();
    }

    // Create custom marker element
    const markerElement = document.createElement("div");
    markerElement.style.cssText = `
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background-color: #ff4444;
      border: 3px solid #ffffff;
      box-shadow: 0 0 0 2px #ff4444, 0 2px 4px rgba(0,0,0,0.3);
      cursor: pointer;
      animation: pulse 2s infinite;
    `;

    // Add CSS animation for pulse effect
    const style = document.createElement("style");
    style.textContent = `
      @keyframes pulse {
        0% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.2); opacity: 0.7; }
        100% { transform: scale(1); opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    // Create marker
    this.selectedMarkers[layerId] = new maplibregl.Marker(markerElement)
      .setLngLat(feature.geometry.coordinates as [number, number])
      .addTo(this.map);

    // Zoom to feature
    this.map.flyTo({
      center: feature.geometry.coordinates as [number, number],
      zoom: 15,
      duration: 1500,
    });

    // Show popup
    this.showPopup(
      new maplibregl.LngLat(
        feature.geometry.coordinates[0],
        feature.geometry.coordinates[1]
      ),
      this.generatePopupHTML(feature, layerId)
    );
  }

  private generatePopupHTML(feature: Feature, layerId: string): string {
    const config = LAYER_CONFIGS[layerId];
    const props = feature.properties;

    switch (layerId) {
      case "population":
        return `
          <div class="font-sans text-sm bg-background/95 rounded-lg p-2 shadow-lg backdrop-blur-md border border-border">
            <div class="font-bold mb-1 text-primary">${escapeHtml(props.village || props.name || "Unknown Area")}</div>
            <div class="text-muted-foreground">Populasi: ${escapeHtml(typeof props.population === "number" ? props.population.toLocaleString() : props.population)}</div>
          </div>`;

      case "schools":
        return `
          <div class="font-sans text-sm bg-background/95 rounded-lg p-3 shadow-lg backdrop-blur-md min-w-[200px] border border-border">
            <div class="font-bold mb-2 text-primary text-base">${escapeHtml(props.nama)}</div>
            <div class="mb-1 text-muted-foreground"><strong>NPSN:</strong> ${escapeHtml(props.npsn)}</div>
            <div class="mb-1 text-muted-foreground"><strong>Alamat:</strong> ${escapeHtml(props.alamat)}</div>
            <div class="mb-1 text-muted-foreground"><strong>Jenjang:</strong> ${escapeHtml(props.jenjang)}</div>
            <div class="mb-1 text-muted-foreground"><strong>Status:</strong> ${escapeHtml(props.status)}</div>
            <div class="mb-1 text-muted-foreground"><strong>Akreditasi:</strong> ${escapeHtml(props.akreditasi)}</div>
            <div class="mb-1 text-muted-foreground"><strong>Siswa:</strong> ${escapeHtml(props.pd)} (${escapeHtml(props.pd_laki)} L, ${escapeHtml(props.pd_perempuan)} P)</div>
            <div class="mb-1 text-muted-foreground"><strong>Guru:</strong> ${escapeHtml(props.ptk)} (${escapeHtml(props.ptk_laki)} L, ${escapeHtml(props.ptk_perempuan)} P)</div>
            <div class="text-muted-foreground"><strong>Rombel:</strong> ${escapeHtml(props.rombel)}</div>
            <div class="mt-2 text-xs text-gray-500"><strong>Organisasi/Sumber:</strong> ${escapeHtml(props.organization ?? props.source ?? "BPS")}</div>
            <div class="mt-2 pt-2 border-t border-border text-xs text-gray-500">
              Klik di mana saja pada peta untuk menutup popup ini
            </div>
          </div>`;

      case "destinations":
        const destImages = Array.isArray(props.images) && props.images.length > 0
          ? props.images
          : [
              "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
              "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=200&fit=crop",
            ];
        return `
          <div class="font-sans text-sm bg-background/95 rounded-lg p-4 shadow-lg backdrop-blur-md min-w-[320px] border border-border">
            <div class="font-bold mb-3 text-primary text-lg">${escapeHtml(props.nama)}</div>
            
            <div class="grid grid-cols-2 gap-2 mb-3">
              ${destImages
                .slice(0, 4)
                .map(
                  (img: string) => `
                <div class="relative overflow-hidden rounded-md">
                  <img src="${img}" alt="${escapeHtml(props.nama)}" class="geo-photo w-full h-20 object-cover hover:scale-105 transition-transform duration-200 cursor-zoom-in" />
                </div>
              `
                )
                .join("")}
            </div>
            
            <div class="space-y-2 text-sm">
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Jenis:</span>
                <span class="px-2 py-1 rounded-full text-xs font-medium" style="background-color: ${
                  config.colorGroups[props.jenis]?.color || "#6B7280"
                }20; color: ${
          config.colorGroups[props.jenis]?.color || "#6B7280"
        }">
                  ${escapeHtml(props.jenis)}
                </span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Lokasi:</span>
                <span>${escapeHtml(props.desa || props.kelurahan)}${escapeHtml(props.kecamatan) ? ", " + escapeHtml(props.kecamatan) : ""}</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Jarak:</span>
                <span>${escapeHtml(props.jarak_ibukota)}</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Transportasi:</span>
                <span>${escapeHtml(props.transportasi)}</span>
              </div>
              <div class="mt-3">
                <span class="font-medium text-muted-foreground">Deskripsi:</span>
                <p class="text-xs mt-1 leading-relaxed">${escapeHtml(props.deskripsi)}</p>
              </div>
              <div class="mt-3">
                <span class="font-medium text-muted-foreground">Fasilitas:</span>
                <div class="flex flex-wrap gap-1 mt-1">
                  ${props.fasilitas
                    ?.slice(0, 3)
                    .map(
                      (facility: string) => `
                    <span class="px-2 py-1 bg-accent text-accent-foreground rounded text-xs">${escapeHtml(facility)}</span>
                  `
                    )
                    .join("")}
                  ${
                    props.fasilitas?.length > 3
                      ? `<span class="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">+${escapeHtml(String(props.fasilitas.length - 3))} lainnya</span>`
                      : ""
                  }
                </div>
              </div>
              <div class="mt-3">
                <span class="font-medium text-muted-foreground">Kegiatan:</span>
                <div class="flex flex-wrap gap-1 mt-1">
                  ${props.kegiatan
                    ?.map(
                      (activity: string) => `
                    <span class="px-2 py-1 bg-primary/10 text-primary rounded text-xs">${escapeHtml(activity)}</span>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
            <div class="mt-3 text-xs text-gray-500"><strong>Organisasi/Sumber:</strong> ${escapeHtml(props.organization ?? props.source ?? "BPS")}</div>
            
            <div class="mt-3 pt-2 border-t border-border text-xs text-gray-500">
              Klik di mana saja pada peta untuk menutup popup ini
            </div>
          </div>`;

      case "faskes":
        const faskesImages = Array.isArray(props.images) && props.images.length > 0
          ? props.images
          : ["/images/Faskes/5.jpg", "/images/Faskes/6.png", "/images/Faskes/8.jpg", "/images/Faskes/10.png"];
        return `
          <div class="font-sans text-sm bg-background/95 rounded-lg p-4 shadow-lg backdrop-blur-md min-w-[320px] border border-border">
            <div class="font-bold mb-3 text-primary text-lg">${escapeHtml(props.nama)}</div>
            
            <div class="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              ${faskesImages
                .slice(0, 4)
                .map(
                  (img: string) => `
                <div class="relative overflow-hidden rounded-md flex-shrink-0">
                  <img src="${img}" alt="${escapeHtml(props.nama)}" class="geo-photo w-24 h-16 object-cover hover:scale-105 transition-transform duration-200 cursor-zoom-in" />
                </div>
              `
                )
                .join("")}
            </div>
            
            <div class="space-y-2 text-sm">
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Tipe:</span>
                <span class="px-2 py-1 rounded-full text-xs font-medium" style="background-color: ${
                  config.colorGroups[props.tipe]?.color || "#6B7280"
                }20; color: ${
          config.colorGroups[props.tipe]?.color || "#6B7280"
        }">
                  ${escapeHtml(props.tipe)}
                </span>
              </div>
              <div class="flex items-start gap-2">
                <span class="font-medium text-muted-foreground min-w-[80px]">Alamat:</span>
                <span>${escapeHtml(props.alamat)}</span>
              </div>
              ${
                props.kelas
                  ? `
                <div class="flex items-start gap-2">
                  <span class="font-medium text-muted-foreground min-w-[80px]">Kelas:</span>
                  <span>${escapeHtml(props.kelas)}</span>
                </div>
              `
                  : ""
              }
              ${
                props.staf
                  ? `
                <div class="flex items-start gap-2">
                  <span class="font-medium text-muted-foreground min-w-[80px]">Staf:</span>
                  <span>${escapeHtml(props.staf)} orang</span>
                </div>
              `
                  : ""
              }
              ${
                props.tempat_tidur
                  ? `
                <div class="flex items-start gap-2">
                  <span class="font-medium text-muted-foreground min-w-[80px]">Tempat Tidur:</span>
                  <span>${escapeHtml(props.tempat_tidur)}</span>
                </div>
              `
                  : ""
              }
              ${
                props.akreditasi
                  ? `
                <div class="flex items-start gap-2">
                  <span class="font-medium text-muted-foreground min-w-[80px]">Akreditasi:</span>
                  <span class="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">${escapeHtml(props.akreditasi)}</span>
                </div>
              `
                  : ""
              }
            </div>
            <div class="mt-3 text-xs text-gray-500"><strong>Organisasi/Sumber:</strong> ${escapeHtml(props.organization ?? props.source ?? "BPS")}</div>
            
            <div class="mt-3 pt-2 border-t border-border text-xs text-gray-500">
              Klik di mana saja pada peta untuk menutup popup ini
            </div>
          </div>`;

      default:
        return `
          <div class="font-sans text-sm bg-background/95 rounded-lg p-2 shadow-lg backdrop-blur-md border border-border">
            <div class="font-bold mb-1 text-primary">${escapeHtml(props.nama || props.name || "Unknown")}</div>
            <div class="text-muted-foreground">No additional information available</div>
          </div>`;
    }
  }

  clearHighlight() {
    Object.values(this.selectedMarkers).forEach((marker) => {
      if (marker) {
        marker.remove();
      }
    });
    this.selectedMarkers = {};
    this.removePopup();
  }

  addBoundaryLayer() {
    if (!this.map.getSource("lebong-boundary")) {
      this.map.addSource("lebong-boundary", {
        type: "geojson",
        data: "/data/lebong.geojson",
      });
    }
    if (!this.map.getLayer("lebong-boundary")) {
      this.map.addLayer({
        id: "lebong-boundary",
        type: "line",
        source: "lebong-boundary",
        paint: {
          "line-color": "#1976D2",
          "line-width": 3,
          "line-opacity": 0.8,
        },
      });
    }
  }

  addPopulationLayer() {
    this.map.addSource("lebong", {
      type: "geojson",
      data: "/data/lebong.geojson",
      generateId: true,
    });
    this.map.addLayer({
      id: "lebong-fills",
      type: "fill",
      source: "lebong",
      paint: {
        "fill-color": [
          "interpolate",
          ["linear"],
          ["get", "population"],
          300,
          "#FFF9C4",
          800,
          "#C8E6C9",
          1300,
          "#81C784",
          1800,
          "#42A5F5",
          2300,
          "#2196F3",
          2800,
          "#1976D2",
        ],
        "fill-opacity": [
          "case",
          ["boolean", ["feature-state", "hover"], false],
          0.9,
          0.8,
        ],
      },
    });
    this.map.addLayer({
      id: "lebong-borders",
      type: "line",
      source: "lebong",
      paint: {
        "line-color": "#546E7A",
        "line-width": 1.5,
        "line-opacity": 0.7,
      },
    });
    this.map.on(
      "mousemove",
      "lebong-fills",
      this.handlePopulationHover.bind(this)
    );
    this.map.on(
      "mouseleave",
      "lebong-fills",
      this.handlePopulationLeave.bind(this)
    );
  }

  addPointsLayer(layerId: string) {
    const config = LAYER_CONFIGS[layerId];
    if (!config) return;

    // Add boundary layer for points view
    this.addBoundaryLayer();

    this.map.addSource(layerId, {
      type: "geojson",
      data: config.source,
      generateId: true,
    });

    const colorExpression = this.getColorExpression(layerId);
    const radiusExpression = this.getRadiusExpression(layerId);

    this.map.addLayer({
      id: `${layerId}-points`,
      type: "circle",
      source: layerId,
      paint: {
        "circle-radius": radiusExpression as any,
        "circle-color": colorExpression as any,
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 2,
        "circle-opacity": [
          "case",
          ["boolean", ["feature-state", "hover"], false],
          1.0,
          0.8,
        ],
        "circle-stroke-opacity": 1,
      },
    });

    // Click to focus/zoom + keep popup open
    this.map.on("click", `${layerId}-points`, (e: any) => {
      if (e.features && e.features.length > 0) {
        const feature = e.features[0];
        this.highlightFeature(feature, layerId);
      }
    });

    this.map.on(
      "mousemove",
      `${layerId}-points`,
      this.handlePointsHover.bind(this, layerId)
    );
    this.map.on(
      "mouseleave",
      `${layerId}-points`,
      this.handlePointsLeave.bind(this, layerId)
    );
  }

  private getColorExpression(layerId: string) {
    const config = LAYER_CONFIGS[layerId];
    if (!config || !config.colorGroups) return "#6B7280";

    const expression: any[] = ["case"];
    const fieldName =
      layerId === "schools"
        ? "jenjang"
        : layerId === "destinations"
        ? "jenis"
        : layerId === "faskes"
        ? "tipe"
        : "type";

    Object.entries(config.colorGroups).forEach(([key, group]) => {
      if (Array.isArray(group.values) && group.values.length > 0) {
        expression.push(
          ["in", ["get", fieldName], ["literal", group.values]],
          group.color
        );
      } else {
        expression.push(["==", ["get", fieldName], key], group.color);
      }
    });
    expression.push("#6B7280"); // default color
    return expression;
  }

  private getRadiusExpression(layerId: string) {
    switch (layerId) {
      case "schools":
        return [
          "interpolate",
          ["linear"],
          ["get", "pd"],
          0,
          6,
          100,
          12,
          300,
          18,
        ];
      case "destinations":
      case "faskes":
      default:
        return 12;
    }
  }

  private handlePopulationHover(e: any) {
    if (e.features && e.features.length > 0) {
      if (this.hoveredStateId) {
        this.map.setFeatureState(
          { source: "lebong", id: this.hoveredStateId },
          { hover: false }
        );
      }
      const newHoveredId = e.features[0].id as string;
      this.setHoveredStateId(newHoveredId);
      this.map.setFeatureState(
        { source: "lebong", id: newHoveredId },
        { hover: true }
      );
      const feature = e.features[0];
      const population = feature.properties?.population || "N/A";
      const name =
        feature.properties?.village ||
        feature.properties?.name ||
        "Unknown Area";
      this.showPopup(
        e.lngLat,
        this.generatePopupHTML(
          {
            type: "Feature",
            geometry: { type: "Point", coordinates: [0, 0] },
            properties: { village: name, population },
          },
          "population"
        )
      );
    }
  }

  private handlePopulationLeave() {
    if (this.hoveredStateId) {
      this.map.setFeatureState(
        { source: "lebong", id: this.hoveredStateId },
        { hover: false }
      );
    }
    this.setHoveredStateId(null);
    this.removePopup();
  }

  private handlePointsHover(layerId: string, e: any) {
    if (e.features && e.features.length > 0) {
      if (this.hoveredStateId) {
        this.map.setFeatureState(
          { source: layerId, id: this.hoveredStateId },
          { hover: false }
        );
      }
      const newHoveredId = e.features[0].id as string;
      this.setHoveredStateId(newHoveredId);
      this.map.setFeatureState(
        { source: layerId, id: newHoveredId },
        { hover: true }
      );
      const feature = e.features[0];
      this.showPopup(e.lngLat, this.generatePopupHTML(feature, layerId));
    }
  }

  private handlePointsLeave(layerId: string) {
    if (this.hoveredStateId) {
      this.map.setFeatureState(
        { source: layerId, id: this.hoveredStateId },
        { hover: false }
      );
    }
    this.setHoveredStateId(null);
    this.removePopup();
  }
}

// Generic Search Component
const GenericSearchBar = ({
  data,
  onItemSelect,
  isVisible,
  layerConfig,
}: {
  data: Feature[];
  onItemSelect: (item: Feature) => void;
  isVisible: boolean;
  layerConfig: DataLayer;
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState<Feature[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = data.filter((item) =>
        layerConfig.searchConfig.searchFields.some((field) =>
          item.properties[field]
            ?.toString()
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
      );
      setFilteredData(filtered.slice(0, 10)); // Limit to 10 results
      setShowDropdown(true);
    } else {
      setFilteredData([]);
      setShowDropdown(false);
    }
  }, [searchTerm, data, layerConfig]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleItemSelect = (item: Feature) => {
    setSearchTerm(
      item.properties[layerConfig.searchConfig.displayFields[0]] || ""
    );
    setShowDropdown(false);
    onItemSelect(item);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setFilteredData([]);
    setShowDropdown(false);
  };

  if (!isVisible) return null;

  const IconComponent = layerConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      ref={searchRef}
      className="absolute top-4 left-4 z-10 w-full max-w-sm"
    >
      <Card className="bg-background/95 backdrop-blur-md shadow-lg border border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-primary flex items-center gap-2">
            <IconComponent className="h-5 w-5" /> Cari {layerConfig.name}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            {layerConfig.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="relative">
            <Input
              type="text"
              placeholder={layerConfig.searchConfig.placeholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-8"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0 text-muted-foreground hover:text-primary"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
            {showDropdown && filteredData.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-background border border-border rounded-md shadow-lg z-20 max-h-[200px] overflow-y-auto mt-1">
                {filteredData.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleItemSelect(item)}
                    className="p-3 cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors text-sm border-b border-border last:border-b-0"
                  >
                    <div className="font-medium text-primary">
                      {
                        item.properties[
                          layerConfig.searchConfig.displayFields[0]
                        ]
                      }
                    </div>
                    <div className="text-muted-foreground text-xs">
                      {layerConfig.searchConfig.displayFields
                        .slice(1)
                        .map((field) => item.properties[field])
                        .filter(Boolean)
                        .join(" • ")}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {showDropdown &&
              filteredData.length === 0 &&
              searchTerm.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-background border border-border rounded-md shadow-lg z-20 p-3 mt-1 text-sm text-muted-foreground text-center">
                  Tidak ada data yang cocok dengan "{searchTerm}"
                </div>
              )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const Legend = ({ selectedDataLayer }: { selectedDataLayer: DataLayer }) => {
  const renderPopulationLegend = () => (
    <Card className="bg-background/95 backdrop-blur-md shadow-lg border border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-primary flex items-center gap-2">
          <Globe className="h-5 w-5" /> Rentang Penduduk
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#1976D2] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">2,800 - 3,300</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#2196F3] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">2,300 - 2,800</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#42A5F5] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">1,800 - 2,300</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#81C784] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">1,300 - 1,800</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#C8E6C9] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">800 - 1,300</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#FFF9C4] border border-border shadow-sm"></span>
            <span className="text-sm text-muted-foreground">300 - 800</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderPointsLegend = (layerConfig: DataLayer) => (
    <Card className="bg-background/95 backdrop-blur-md shadow-lg border border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-primary flex items-center gap-2">
          <layerConfig.icon className="h-5 w-5" /> {layerConfig.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-2">
          {Object.entries(layerConfig.colorGroups).map(([key, group]) => (
            <div key={key} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-5 h-5 rounded-full border border-border shadow-sm"
                  style={{ backgroundColor: group.color }}
                ></span>
                <span className="text-sm text-muted-foreground">
                  {group.name}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border space-y-1">
          <div className="text-xs text-muted-foreground">
            <strong>Ukuran Lingkaran:</strong>{" "}
            {layerConfig.id === "schools" ? "Jumlah siswa" : "Sama untuk semua"}
          </div>
          <div className="text-xs text-muted-foreground">
            <strong>Hover:</strong> Lihat informasi detail
          </div>
          <div className="text-xs text-muted-foreground">
            <strong>Border Biru:</strong> Batas Kabupaten
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (selectedDataLayer.id === "population") {
    return renderPopulationLegend();
  } else {
    return renderPointsLegend(selectedDataLayer);
  }
};

// Controls Component
const Controls = ({
  selectedDataLayer,
  selectedStyle,
  onDataLayerChange,
  onStyleChange,
  isVisible,
}: {
  selectedDataLayer: DataLayer;
  selectedStyle: MapStyle;
  onDataLayerChange: (layerId: string) => void;
  onStyleChange: (styleId: string) => void;
  isVisible: boolean;
}) => {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
      className="absolute top-4 right-4 z-10 w-full max-w-xs"
    >
      <Card className="bg-background/95 backdrop-blur-md shadow-lg border border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-primary flex items-center gap-2">
            <Layers className="h-5 w-5" /> Pengaturan Peta
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="data-layer-select"
              className="text-sm font-medium text-muted-foreground"
            >
              Katalog Layer
            </label>
            <Select
              value={selectedDataLayer.id}
              onValueChange={onDataLayerChange}
            >
              <SelectTrigger id="data-layer-select">
                <SelectValue placeholder="Pilih lapisan data" />
              </SelectTrigger>
              <SelectContent>
                {DATA_LAYERS.map((layer) => (
                  <SelectItem key={layer.id} value={layer.id}>
                    <div className="flex items-center gap-2">
                      <layer.icon className="h-4 w-4" />
                      {layer.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              {selectedDataLayer.description}
            </p>
          </div>
          <div className="space-y-2">
            <label
              htmlFor="map-style-select"
              className="text-sm font-medium text-muted-foreground"
            >
              Gaya Peta
            </label>
            <Select value={selectedStyle.id} onValueChange={onStyleChange}>
              <SelectTrigger id="map-style-select">
                <SelectValue placeholder="Pilih gaya peta" />
              </SelectTrigger>
              <SelectContent>
                {MAP_STYLES.map((style) => (
                  <SelectItem key={style.id} value={style.id}>
                    {style.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

// Main Component
export default function GeografisPage() {
  const { props } = usePage<{ auth?: { user?: { role?: string } } }>();
  const mapManager = useMapManager();
  const [selectedStyle, setSelectedStyle] = useState(MAP_STYLES[0]); // Default to Satellite
  const [selectedDataLayer, setSelectedDataLayer] = useState(DATA_LAYERS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [showWidgets, setShowWidgets] = useState(true); // State to toggle widget visibility
  const layerManagerRef = useRef<LayerManager | null>(null);
  const canManageGeografis = props.auth?.user?.role && ["admin", "operator"].includes(props.auth.user.role);

  // Load data on mount
  useEffect(() => {
    mapManager.loadAllLayerData();
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapManager.mapContainer.current) return;

    try {
      mapManager.map.current = new maplibregl.Map({
        container: mapManager.mapContainer.current,
        style: selectedStyle.style,
        center: [102.2, -3.1],
        zoom: 9,
      });

      const layerManager = new LayerManager(
        mapManager.map.current,
        mapManager.showPopup,
        mapManager.removePopup,
        mapManager.hoveredStateId,
        mapManager.setHoveredStateId
      );
      layerManagerRef.current = layerManager;

      mapManager.map.current.on("load", () => {
        if (selectedDataLayer.id === "population") {
          layerManager.addPopulationLayer();
        } else {
          layerManager.addPointsLayer(selectedDataLayer.id);
        }
      });

      // Click empty map to clear highlight; clicking a point focuses it
      mapManager.map.current.on("click", (e) => {
        const pointLayers = ["schools-points", "destinations-points", "faskes-points"];
        const hit = mapManager.map.current?.queryRenderedFeatures(e.point, {
          layers: pointLayers.filter((l) => mapManager.map.current?.getLayer(l)),
        });
        if (!hit || hit.length === 0) {
          layerManager.clearHighlight();
        }
      });

      mapManager.map.current.on("error", (e) => {
        console.error("MapLibre error:", e);
        mapManager.setError(
          "Failed to load map. Please check your internet connection."
        );
      });
    } catch (err) {
      console.error("Map initialization error:", err);
      mapManager.setError("Failed to initialize map.");
    }

    return () => {
      if (mapManager.popup.current) {
        mapManager.popup.current.remove();
      }
      mapManager.map.current?.remove();
    };
  }, [selectedStyle]); // Re-initialize map when style changes

  // Handle data layer change
  useEffect(() => {
    if (!mapManager.map.current || !mapManager.map.current.isStyleLoaded())
      return;
    setIsLoading(true);
    const layerManager = new LayerManager(
      mapManager.map.current,
      mapManager.showPopup,
      mapManager.removePopup,
      mapManager.hoveredStateId,
      mapManager.setHoveredStateId
    );
    layerManagerRef.current = layerManager;
    layerManager.clearAllLayers();

    if (selectedDataLayer.id === "population") {
      layerManager.addPopulationLayer();
    } else {
      layerManager.addPointsLayer(selectedDataLayer.id);
    }
    setIsLoading(false);
  }, [selectedDataLayer]);

  const handleStyleChange = (styleId: string) => {
    const newStyle = MAP_STYLES.find((s) => s.id === styleId);
    if (newStyle) {
      setSelectedStyle(newStyle);
    }
  };

  const handleDataLayerChange = (layerId: string) => {
    const newLayer = LAYER_CONFIGS[layerId];
    if (newLayer) {
      setSelectedDataLayer(newLayer);
    }
  };

  const handleItemSelect = (item: Feature) => {
    if (layerManagerRef.current) {
      layerManagerRef.current.highlightFeature(item, selectedDataLayer.id);
    }
  };

  if (mapManager.error) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center bg-gray-100 dark:bg-gray-900">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md max-w-md">
            <h2 className="text-xl font-bold text-red-600 mb-4">Map Error</h2>
            <p className="text-gray-700 dark:text-gray-300">
              {mapManager.error}
            </p>
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Please check your internet connection and try refreshing the
                page.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
            Satu Peta Kabupaten Lebong
          </h2>
          {canManageGeografis && (
              <Link
                href="/admin/geografis-facilities"
                className="inline-flex items-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
              >
                <Settings2 className="size-4" />
                Kelola Data Geografis
              </Link>
            )}
        </div>
        <div className="relative w-full h-[calc(100vh-160px)] rounded-lg border bg-gray-50 dark:bg-gray-900 overflow-hidden">
          <div
            ref={mapManager.mapContainer}
            className="w-full h-full rounded-lg"
          />
          {isLoading && (
            <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center rounded-lg z-20">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  Loading data...
                </div>
              </div>
            </div>
          )}

          <AnimatePresence>
            {showWidgets && (
              <>
                <GenericSearchBar
                  data={mapManager.layerData[selectedDataLayer.id] || []}
                  onItemSelect={handleItemSelect}
                  isVisible={selectedDataLayer.type === "points"}
                  layerConfig={selectedDataLayer}
                />
                <Controls
                  selectedDataLayer={selectedDataLayer}
                  selectedStyle={selectedStyle}
                  onDataLayerChange={handleDataLayerChange}
                  onStyleChange={handleStyleChange}
                  isVisible={true} // Controls are always visible when widgets are shown
                />
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-4 right-4 z-10 w-full max-w-xs"
                >
                  <Legend selectedDataLayer={selectedDataLayer} />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div className="absolute bottom-4 left-4 z-20">
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full shadow-lg h-12 w-12"
              onClick={() => setShowWidgets(!showWidgets)}
            >
              <Layers className="h-6 w-6" />
              <span className="sr-only">
                {showWidgets ? "Hide Map Widgets" : "Show Map Widgets"}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
