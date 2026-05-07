import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import {
  Save,
  Loader2,
  Download,
  FileText,
  FileSpreadsheet,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import * as XLSX from "xlsx";

// Types for the API response
interface Indicator {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  unit: string | null;
  dataType: string;
  categoryName: string;
  categorySlug: string;
  organization?: string | null;
}

interface ApiResponse {
  success: boolean;
  data: {
    organizations: string[];
    indicators: Indicator[];
    transformedData: Record<string, any>[];
    dataLabels: Record<string, string>;
  };
}

export default function DataSelectionPage() {
  const [selectedOrganizations, setSelectedOrganizations] = useState<string[]>(
    []
  );
  const [selectedMetrics, setSelectedMetrics] = useState<
    Record<string, boolean>
  >({});
  const [chartType, setChartType] = useState("line");
  const [timeRange, setTimeRange] = useState("all");
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Data from API
  const [organizations, setOrganizations] = useState<string[]>([]);
  const [indicators, setIndicators] = useState<Indicator[]>([]);
  const [transformedData, setTransformedData] = useState<Record<string, any>[]>(
    []
  );
  const [dataLabels, setDataLabels] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (selectedOrganizations.length > 0) {
        params.set("organizations", selectedOrganizations.join(","));
      }

      const response = await fetch(
        `/api/data-selection${params.toString() ? `?${params.toString()}` : ""}`
      );
      const result: ApiResponse = await response.json();

      if (!result.success) {
        throw new Error("Failed to fetch data");
      }

      setOrganizations(result.data.organizations ?? []);
      setIndicators(result.data.indicators);
      setTransformedData(result.data.transformedData);
      setDataLabels(result.data.dataLabels);

      // Initialize selected metrics if empty
      if (Object.keys(selectedMetrics).length === 0) {
        const initialSelected: Record<string, boolean> = {};
        result.data.indicators.forEach((indicator, index) => {
          initialSelected[indicator.slug] = index === 0; // Only first indicator is checked
        });
        setSelectedMetrics(initialSelected);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  // Refetch when organization filter changes
  useEffect(() => {
    if (!mounted) return;
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOrganizations]);

  // Filter data berdasarkan rentang waktu
  const filteredData = (() => {
    if (timeRange === "all") return transformedData;
    const currentYear = new Date().getFullYear();
    const yearsToShow = Number.parseInt(timeRange);
    return transformedData.filter(
      (item) => item.year > currentYear - yearsToShow
    );
  })();

  // Dapatkan metrik yang dipilih untuk grafik
  const getSelectedMetrics = () => {
    return Object.keys(selectedMetrics).filter((key) => selectedMetrics[key]);
  };

  // Prepare data for export (only selected metrics)
  const getExportData = () => {
    const selectedMetricKeys = getSelectedMetrics();
    return filteredData.map((item) => {
      const exportItem: Record<string, any> = { Tahun: item.year };
      selectedMetricKeys.forEach((metric) => {
        exportItem[dataLabels[metric] || metric] = item[metric];
      });
      return exportItem;
    });
  };

  // Download as CSV
  const downloadCSV = () => {
    const exportData = getExportData();
    if (exportData.length === 0) {
      alert("Pilih setidaknya satu metrik untuk diunduh!");
      return;
    }

    const headers = Object.keys(exportData[0]);
    const csvContent = [
      headers.join(","),
      ...exportData.map((row) =>
        headers
          .map((header) => {
            const value = row[header];
            // Handle values that might contain commas
            return typeof value === "string" && value.includes(",")
              ? `"${value}"`
              : value;
          })
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);

    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const selectedCount = getSelectedMetrics().length;
    link.setAttribute(
      "download",
      `data-ekonomi-lebong-${selectedCount}-metrik-${timestamp}.csv`
    );

    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download as Excel
  const downloadExcel = () => {
    const exportData = getExportData();
    if (exportData.length === 0) {
      alert("Pilih setidaknya satu metrik untuk diunduh!");
      return;
    }

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData);

    // Set column widths
    const colWidths = Object.keys(exportData[0]).map((key) => ({
      wch: Math.max(key.length, 15),
    }));
    ws["!cols"] = colWidths;

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, "Data Ekonomi Lebong");

    // Add metadata sheet
    const metadata = [
      {
        Informasi: "Sumber Data",
        Nilai: "Dataloka Lebong - Dashboard Statistik Lebong",
      },
      { Informasi: "Tanggal Unduh", Nilai: new Date().toLocaleString("id-ID") },
      {
        Informasi: "Rentang Waktu",
        Nilai:
          timeRange === "all" ? "Semua Tahun" : `${timeRange} Tahun Terakhir`,
      },
      { Informasi: "Jumlah Metrik", Nilai: getSelectedMetrics().length },
      {
        Informasi: "Metrik Dipilih",
        Nilai: getSelectedMetrics()
          .map((m) => dataLabels[m])
          .join(", "),
      },
    ];
    const metaWs = XLSX.utils.json_to_sheet(metadata);
    metaWs["!cols"] = [{ wch: 20 }, { wch: 50 }];
    XLSX.utils.book_append_sheet(wb, metaWs, "Metadata");

    // Generate filename
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-");
    const selectedCount = getSelectedMetrics().length;
    const filename = `data-ekonomi-lebong-${selectedCount}-metrik-${timestamp}.xlsx`;

    // Save file
    XLSX.writeFile(wb, filename);
  };

  // Warna untuk garis grafik
  const getColorPalette = (count: number) => {
    const baseColors = [
      "#f97316", // Orange (primary)
      "#3b82f6", // Blue
      "#10b981", // Emerald
      "#f59e0b", // Amber
      "#ef4444", // Red
      "#8b5cf6", // Violet
      "#06b6d4", // Cyan
      "#84cc16", // Lime
      "#f43f5e", // Rose
      "#6366f1", // Indigo
      "#14b8a6", // Teal
      "#eab308", // Yellow
    ];

    if (count <= 1) {
      return [baseColors[0]]; // Single color for one metric
    }

    return baseColors.slice(0, Math.max(1, count));
  };

  const colors = getColorPalette(getSelectedMetrics().length);

  const handleMetricChange = (metric: string) => {
    setSelectedMetrics({
      ...selectedMetrics,
      [metric]: !selectedMetrics[metric],
    });
  };

  const handleSavePreferences = () => {
    // Save to localStorage
    localStorage.setItem(
      "dataSelectionPreferences",
      JSON.stringify({
        selectedOrganizations,
        selectedMetrics,
        chartType,
        timeRange,
      })
    );
    alert("Preferensi berhasil disimpan!");
  };

  // Load preferences on mount
  useEffect(() => {
    const savedPreferences = localStorage.getItem("dataSelectionPreferences");
    if (savedPreferences) {
      try {
        const preferences = JSON.parse(savedPreferences);
        setSelectedOrganizations(preferences.selectedOrganizations || []);
        setSelectedMetrics(preferences.selectedMetrics || selectedMetrics);
        setChartType(preferences.chartType || chartType);
        setTimeRange(preferences.timeRange || timeRange);
      } catch (error) {
        console.error("Error loading preferences:", error);
      }
    }
  }, []);

  if (!mounted) return null;

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center space-x-2">
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>Memuat data...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-red-500 mb-4">Error: {error}</p>
            <Button onClick={fetchData}>Coba Lagi</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 mx-auto w-full">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
            Pilihan Data
          </h2>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Unduh Data
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={downloadCSV}
                  className="cursor-pointer"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Unduh sebagai CSV
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={downloadExcel}
                  className="cursor-pointer"
                >
                  <FileSpreadsheet className="mr-2 h-4 w-4" />
                  Unduh sebagai Excel
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button onClick={handleSavePreferences}>
              <Save className="mr-2 h-4 w-4" />
              Simpan Preferensi
            </Button>
          </div>
        </div>
        {/* Download Info Card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Download className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-blue-900 dark:text-blue-100">
                      Siap untuk diunduh: {getSelectedMetrics().length} metrik,{" "}
                      {filteredData.length} tahun data
                    </p>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      Format tersedia: CSV dan Excel dengan metadata lengkap
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                    {getSelectedMetrics().length > 0
                      ? "Data siap"
                      : "Pilih metrik"}
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    {new Date().toLocaleDateString("id-ID")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1"
          >
            <Card>
              <CardHeader>
                <CardTitle>Pilih Metrik</CardTitle>
                <CardDescription>
                  Pilih indikator ekonomi yang ingin ditampilkan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <Label htmlFor="organization">Organisasi Data</Label>
                  <Select
                    value={selectedOrganizations[0] ?? "all"}
                    onValueChange={(value) =>
                      setSelectedOrganizations(value === "all" ? [] : [value])
                    }
                  >
                    <SelectTrigger id="organization">
                      <SelectValue placeholder="Pilih organisasi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Semua Organisasi</SelectItem>
                      {organizations.map((org) => (
                        <SelectItem key={org} value={org}>
                          {org}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {indicators.map((indicator) => (
                    <div
                      key={indicator.slug}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={indicator.slug}
                        checked={selectedMetrics[indicator.slug] || false}
                        onCheckedChange={() =>
                          handleMetricChange(indicator.slug)
                        }
                      />
                      <Label htmlFor={indicator.slug} className="cursor-pointer">
                        {indicator.name}
                        {indicator.unit && (
                          <span className="text-muted-foreground ml-1">
                            ({indicator.unit})
                          </span>
                        )}
                      </Label>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="chart-type">Jenis Grafik</Label>
                    <Select value={chartType} onValueChange={setChartType}>
                      <SelectTrigger id="chart-type">
                        <SelectValue placeholder="Pilih jenis grafik" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="line">Grafik Garis</SelectItem>
                        <SelectItem value="bar">Grafik Batang</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time-range">Rentang Waktu</Label>
                    <Select value={timeRange} onValueChange={setTimeRange}>
                      <SelectTrigger id="time-range">
                        <SelectValue placeholder="Pilih rentang waktu" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Semua Tahun</SelectItem>
                        <SelectItem value="3">3 Tahun Terakhir</SelectItem>
                        <SelectItem value="5">5 Tahun Terakhir</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle>Pratinjau Data</CardTitle>
                <CardDescription>
                  Menampilkan {getSelectedMetrics().length} metrik yang dipilih
                  selama {filteredData.length} tahun
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredData.length === 0 ? (
                  <div className="h-[500px] flex items-center justify-center text-muted-foreground">
                    Tidak ada data untuk ditampilkan
                  </div>
                ) : (
                  <div className="h-[500px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      {chartType === "line" ? (
                        <LineChart data={filteredData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip cursor={false} />
                          <Legend />
                          {getSelectedMetrics().map((metric, index) => (
                            <Line
                              key={metric}
                              type="monotone"
                              dataKey={metric}
                              name={dataLabels[metric] || metric}
                              stroke={colors[index % colors.length]}
                              activeDot={{ r: 8 }}
                              dot={{ r: 4 }}
                              strokeWidth={2}
                            >
                              <LabelList
                                position="top"
                                offset={12}
                                className="fill-foreground"
                                fontSize={12}
                              />
                            </Line>
                          ))}
                        </LineChart>
                      ) : (
                        <BarChart data={filteredData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="year" />
                          <YAxis />
                          <Tooltip cursor={false} />
                          <Legend />
                          {getSelectedMetrics().map((metric, index) => (
                            <Bar
                              key={metric}
                              dataKey={metric}
                              name={dataLabels[metric] || metric}
                              fill={colors[index % colors.length]}
                              radius={6}
                            >
                              <LabelList
                                position="top"
                                offset={12}
                                className="fill-foreground"
                                fontSize={12}
                              />
                            </Bar>
                          ))}
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Tabel Data</CardTitle>
              <CardDescription>
                Data mentah untuk metrik yang dipilih
              </CardDescription>
            </CardHeader>
            <CardContent>
              {filteredData.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  Tidak ada data untuk ditampilkan
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr>
                        <th className="border px-4 py-2 text-left bg-muted">
                          Tahun
                        </th>
                        {getSelectedMetrics().map((metric) => (
                          <th
                            key={metric}
                            className="border px-4 py-2 text-left bg-muted"
                          >
                            {dataLabels[metric] || metric}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData.map((item, index) => (
                        <tr
                          key={item.year}
                          className={index % 2 === 0 ? "bg-muted/20" : ""}
                        >
                          <td className="border px-4 py-2 font-medium">
                            {item.year}
                          </td>
                          {getSelectedMetrics().map((metric) => (
                            <td key={metric} className="border px-4 py-2">
                              {metric === "gini_ratio"
                                ? item[metric]?.toFixed(4)
                                : metric === "pendapatan_perkapita"
                                  ? `Rp ${item[metric]} juta`
                                  : typeof item[metric] === "number"
                                    ? item[metric].toLocaleString("id-ID")
                                    : item[metric] || "-"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
