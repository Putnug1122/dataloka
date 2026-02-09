import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AppLayout from '@/layouts/app-layout';
import { DataTable } from '@/components/admin/data-table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Pencil, Trash2, Download, Upload, MapPin, ImageIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

function getCsrfToken(): string {
  return document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content ?? '';
}

const LAYERS = [
  { value: 'schools', label: 'Data Sekolah' },
  { value: 'faskes', label: 'Fasilitas Kesehatan' },
  { value: 'destinations', label: 'Destinasi Wisata' },
] as const;

const LAYER_PROPERTY_KEYS: Record<string, string[]> = {
  schools: ['npsn', 'alamat', 'jenjang', 'status', 'akreditasi', 'ptk', 'ptk_laki', 'ptk_perempuan', 'pd', 'pd_laki', 'pd_perempuan', 'rombel', 'kabupaten', 'provinsi', 'kode_kabupaten', 'kode_provinsi'],
  faskes: ['tipe', 'alamat', 'kabupaten', 'provinsi', 'staf', 'kelas', 'tempat_tidur', 'akreditasi', 'source'],
  destinations: ['jenis', 'desa', 'kelurahan', 'kecamatan', 'jarak_ibukota', 'transportasi', 'deskripsi', 'fasilitas', 'kegiatan', 'kabupaten', 'provinsi'],
};

interface FacilityImage {
  id: number;
  path: string;
  sort_order: number;
  caption: string | null;
}

interface GeografisFacility {
  id: number;
  layer_slug: string;
  name: string;
  lat: string;
  lng: string;
  properties: Record<string, unknown>;
  is_active: boolean;
  images: FacilityImage[];
  created_at: string;
  updated_at: string;
}

export default function GeografisFacilitiesPage() {
  const [layer, setLayer] = useState<string>('schools');
  const [data, setData] = useState<GeografisFacility[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isActiveFilter, setIsActiveFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(15);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<GeografisFacility | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    lat: string;
    lng: string;
    properties: Record<string, string | number>;
    is_active: boolean;
  }>({ name: '', lat: '', lng: '', properties: {}, is_active: true });
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [removeImageIds, setRemoveImageIds] = useState<number[]>([]);
  const [uploading, setUploading] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importResult, setImportResult] = useState<{ created: number; errors: string[] } | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        layer_slug: layer,
        page: String(currentPage),
        per_page: String(itemsPerPage),
        ...(search && { search }),
        ...(isActiveFilter && { is_active: isActiveFilter }),
      });
      const response = await fetch(`/admin/geografis-facilities?${params}`, {
        headers: { Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
      });
      const result = await response.json();
      setData(result.data ?? []);
      setTotalPages(result.last_page ?? 1);
      setTotalItems(result.total ?? 0);
    } catch (error) {
      console.error('Error fetching facilities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (layer) fetchData();
  }, [layer, currentPage, itemsPerPage, search, isActiveFilter]);

  const openCreateDialog = () => {
    setEditingFacility(null);
    setFormData({
      name: '',
      lat: '',
      lng: '',
      properties: {},
      is_active: true,
    });
    setImageFiles([]);
    setRemoveImageIds([]);
    setDialogOpen(true);
  };

  const openEditDialog = (facility: GeografisFacility) => {
    setEditingFacility(facility);
    const props: Record<string, string | number> = {};
    const keys = LAYER_PROPERTY_KEYS[facility.layer_slug] ?? [];
    for (const k of keys) {
      const v = facility.properties?.[k];
      if (v !== undefined && v !== null) {
        props[k] = Array.isArray(v) ? (v as string[]).join('; ') : String(v);
      }
    }
    setFormData({
      name: facility.name,
      lat: String(facility.lat),
      lng: String(facility.lng),
      properties: props,
      is_active: facility.is_active,
    });
    setImageFiles([]);
    setRemoveImageIds([]);
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) {
      errors.name = 'Nama wajib diisi';
    }
    const latNum = Number(formData.lat);
    if (!formData.lat.trim() || Number.isNaN(latNum) || latNum < -90 || latNum > 90) {
      errors.lat = 'Latitude harus antara -90 dan 90';
    }
    const lngNum = Number(formData.lng);
    if (!formData.lng.trim() || Number.isNaN(lngNum) || lngNum < -180 || lngNum > 180) {
      errors.lng = 'Longitude harus antara -180 dan 180';
    }
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});
    setUploading(true);
    try {
      const body = new FormData();
      body.append('name', formData.name);
      body.append('lat', formData.lat);
      body.append('lng', formData.lng);
      body.append('is_active', formData.is_active ? '1' : '0');
      body.append('properties', JSON.stringify(formData.properties));

      if (editingFacility) {
        body.append('_method', 'PUT');
        removeImageIds.forEach((id) => body.append('remove_image_ids[]', String(id)));
        imageFiles.forEach((f) => body.append('images[]', f));
        const response = await fetch(`/admin/geografis-facilities/${editingFacility.id}`, {
          method: 'POST',
          body,
          headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-CSRF-TOKEN': getCsrfToken() },
        });
        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          if (err.errors) {
            const fe: Record<string, string> = {};
            Object.entries(err.errors as Record<string, string[]>).forEach(([k, v]) => {
              if (v && v.length) fe[k] = v[0];
            });
            setFormErrors(fe);
          }
          throw new Error(err.message || 'Failed to update');
        }
      } else {
        body.append('layer_slug', layer);
        imageFiles.forEach((f) => body.append('images[]', f));
        const response = await fetch('/admin/geografis-facilities', {
          method: 'POST',
          body,
          headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-CSRF-TOKEN': getCsrfToken() },
        });
        if (!response.ok) {
          const err = await response.json().catch(() => ({}));
          if (err.errors) {
            const fe: Record<string, string> = {};
            Object.entries(err.errors as Record<string, string[]>).forEach(([k, v]) => {
              if (v && v.length) fe[k] = v[0];
            });
            setFormErrors(fe);
          }
          throw new Error(err.message || 'Failed to create');
        }
      }
      setDialogOpen(false);
      fetchData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus fasilitas ini?')) return;
    try {
      await fetch(`/admin/geografis-facilities/${id}`, {
      method: 'DELETE',
      headers: { Accept: 'application/json', 'X-CSRF-TOKEN': getCsrfToken() },
    });
      fetchData();
    } catch (error) {
      console.error('Error deleting facility:', error);
      alert('Gagal menghapus');
    }
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!importFile) {
      alert('Pilih file CSV terlebih dahulu');
      return;
    }
    setUploading(true);
    setImportResult(null);
    try {
      const form = new FormData();
      form.append('file', importFile);
      const response = await fetch(`/admin/geografis-facilities/import/${layer}`, {
        method: 'POST',
        body: form,
        headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-CSRF-TOKEN': getCsrfToken() },
      });
      const result = await response.json();
      setImportResult({ created: result.created ?? 0, errors: result.errors ?? [] });
      setImportFile(null);
      if (result.created > 0) fetchData();
    } catch (error) {
      console.error('Import error:', error);
      alert('Gagal mengimpor');
    } finally {
      setUploading(false);
    }
  };

  const propertyKeys = LAYER_PROPERTY_KEYS[layer] ?? [];
  const columns = [
    { header: 'Nama', accessor: (row: GeografisFacility) => row.name },
    { header: 'Lat', accessor: (row: GeografisFacility) => String(row.lat), className: 'w-[100px]' },
    { header: 'Lng', accessor: (row: GeografisFacility) => String(row.lng), className: 'w-[100px]' },
    ...(propertyKeys.slice(0, 2).map((key) => ({
      header: key,
      accessor: (row: GeografisFacility) => {
        const v = row.properties?.[key];
        if (v === undefined || v === null) return '-';
        return Array.isArray(v) ? (v as string[]).join(', ') : String(v);
      },
      className: 'max-w-[140px] truncate',
    })) as { header: string; accessor: (row: GeografisFacility) => string; className?: string }[]),
    {
      header: 'Gambar',
      accessor: (row: GeografisFacility) => (
        <span className="flex items-center gap-1">
          <ImageIcon className="size-4 text-muted-foreground" />
          {row.images?.length ?? 0}
        </span>
      ),
      className: 'w-[80px]',
    },
    {
      header: 'Status',
      accessor: (row: GeografisFacility) => (
        <Badge variant={row.is_active ? 'default' : 'secondary'}>{row.is_active ? 'Aktif' : 'Nonaktif'}</Badge>
      ),
      className: 'w-[90px]',
    },
  ];

  return (
    <AppLayout>
      <Head title="Kelola Data Geografis" />
      <div className="space-y-6 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">Kelola Data Geografis</h1>
            <p className="text-muted-foreground">
              CRUD fasilitas per layer (Sekolah, Faskes, Wisata) dan unggah bulk via CSV
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Label className="whitespace-nowrap">Layer</Label>
            <Select value={layer} onValueChange={(v) => { setLayer(v); setCurrentPage(1); }}>
              <SelectTrigger className="w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LAYERS.map((l) => (
                  <SelectItem key={l.value} value={l.value}>
                    {l.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={openCreateDialog}>
            <Plus className="mr-2 size-4" />
            Tambah Fasilitas
          </Button>
          <a
            href={`/admin/geografis-facilities/template/${layer}`}
            download
            className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium hover:bg-secondary/80"
          >
            <Download className="mr-2 size-4" />
            Unduh Template CSV
          </a>
        </div>

        {/* Import CSV */}
        <div className="rounded-lg border bg-card p-4">
          <h3 className="mb-2 font-semibold">Unggah CSV (Bulk)</h3>
          <p className="mb-3 text-sm text-muted-foreground">
            Isi data sesuai template, simpan sebagai CSV, lalu unggah di sini.
          </p>
          <form onSubmit={handleImport} className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[200px]">
              <Input
                type="file"
                accept=".csv,.txt"
                onChange={(e) => setImportFile(e.target.files?.[0] ?? null)}
              />
            </div>
            <Button type="submit" disabled={!importFile || uploading}>
              <Upload className="mr-2 size-4" />
              {uploading ? 'Mengunggah...' : 'Impor CSV'}
            </Button>
          </form>
          {importResult && (
            <div className="mt-3 text-sm">
              <span className="text-green-600">Impor: {importResult.created} baris.</span>
              {importResult.errors.length > 0 && (
                <ul className="mt-1 list-inside list-disc text-destructive">
                  {importResult.errors.slice(0, 5).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                  {importResult.errors.length > 5 && (
                    <li>... dan {importResult.errors.length - 5} error lainnya</li>
                  )}
                </ul>
              )}
            </div>
          )}
        </div>

        <div>
          <DataTable
            columns={columns}
            data={data}
            pagination={{
              currentPage,
              totalPages,
              totalItems,
              itemsPerPage,
              onPageChange: setCurrentPage,
              onPerPageChange: setItemsPerPage,
            }}
            search={{
              placeholder: 'Cari nama atau properti...',
              value: search,
              onChange: setSearch,
            }}
            filters={[
              {
                key: 'is_active',
                label: 'Status',
                options: [
                  { value: 'true', label: 'Aktif' },
                  { value: 'false', label: 'Nonaktif' },
                ],
                value: isActiveFilter,
                onChange: setIsActiveFilter,
              },
            ]}
            actions={(row) => (
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEditDialog(row)} title="Edit">
                  <Pencil className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(row.id)} title="Hapus">
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            )}
            emptyMessage="Belum ada data. Tambah satu per satu atau impor CSV."
          />
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-h-[90vh] overflow-y-auto max-w-2xl">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>{editingFacility ? 'Edit Fasilitas' : 'Tambah Fasilitas'}</DialogTitle>
                <DialogDescription>
                  Isi nama, koordinat (lat/lng), dan properti sesuai layer. Gambar opsional.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                    <Label htmlFor="name">Nama *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                {formErrors.name && <p className="text-xs text-red-500">{formErrors.name}</p>}
                  </div>
                  <div className="flex gap-2">
                    <div className="space-y-2 flex-1">
                      <Label htmlFor="lat">Latitude *</Label>
                      <Input
                        id="lat"
                        type="text"
                        inputMode="decimal"
                        value={formData.lat}
                        onChange={(e) => setFormData({ ...formData, lat: e.target.value })}
                        placeholder="-3.1879"
                        required
                      />
                    {formErrors.lat && <p className="text-xs text-red-500">{formErrors.lat}</p>}
                    </div>
                    <div className="space-y-2 flex-1">
                      <Label htmlFor="lng">Longitude *</Label>
                      <Input
                        id="lng"
                        type="text"
                        inputMode="decimal"
                        value={formData.lng}
                        onChange={(e) => setFormData({ ...formData, lng: e.target.value })}
                        placeholder="102.3303"
                        required
                      />
                    {formErrors.lng && <p className="text-xs text-red-500">{formErrors.lng}</p>}
                    </div>
                  </div>
                </div>

                {propertyKeys.map((key) => (
                  <div key={key} className="space-y-2">
                    <Label htmlFor={`prop-${key}`}>{key}</Label>
                    {(key === 'deskripsi' || key === 'fasilitas' || key === 'kegiatan') ? (
                      <Textarea
                        id={`prop-${key}`}
                        value={formData.properties[key] ?? ''}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            properties: { ...formData.properties, [key]: e.target.value },
                          })
                        }
                        placeholder={key === 'fasilitas' || key === 'kegiatan' ? 'Pisahkan dengan ; atau baris baru' : ''}
                        rows={key === 'deskripsi' ? 3 : 2}
                      />
                    ) : (
                      <Input
                        id={`prop-${key}`}
                        value={formData.properties[key] ?? ''}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            properties: { ...formData.properties, [key]: e.target.value },
                          })
                        }
                      />
                    )}
                  </div>
                ))}

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(c) => setFormData({ ...formData, is_active: c === true })}
                  />
                  <Label htmlFor="is_active" className="cursor-pointer">Aktif (tampil di peta)</Label>
                </div>

                {/* Existing images (edit only) */}
                {editingFacility && editingFacility.images?.length > 0 && (
                  <div className="space-y-2">
                    <Label>Gambar saat ini</Label>
                    <div className="flex flex-wrap gap-2">
                      {editingFacility.images.map((img) => (
                        <div key={img.id} className="relative">
                          <img
                            src={`/storage/${img.path}`}
                            alt=""
                            className="h-20 w-20 rounded object-cover border"
                          />
                          {removeImageIds.includes(img.id) ? (
                            <span className="absolute inset-0 flex items-center justify-center rounded bg-black/50 text-xs text-white">
                              Akan dihapus
                            </span>
                          ) : (
                            <Button
                              type="button"
                              variant="destructive"
                              size="icon"
                              className="absolute -right-1 -top-1 size-6"
                              onClick={() => setRemoveImageIds((prev) => [...prev, img.id])}
                            >
                              ×
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Gambar baru (opsional)</Label>
                  <Input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => setImageFiles(Array.from(e.target.files ?? []))}
                  />
                  {imageFiles.length > 0 && (
                    <p className="text-xs text-muted-foreground">{imageFiles.length} file dipilih</p>
                  )}
                </div>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Batal
                </Button>
                <Button type="submit" disabled={uploading}>
                  {uploading ? 'Menyimpan...' : 'Simpan'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
