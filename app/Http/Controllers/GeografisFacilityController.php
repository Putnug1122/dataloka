<?php

namespace App\Http\Controllers;

use App\Models\GeografisFacility;
use App\Models\GeografisFacilityImage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

class GeografisFacilityController extends Controller
{
    /** Template columns per layer for Excel/CSV (name and lat/lng always first) */
    public const LAYER_COLUMNS = [
        'schools' => ['name', 'lat', 'lng', 'npsn', 'alamat', 'jenjang', 'status', 'akreditasi', 'ptk', 'ptk_laki', 'ptk_perempuan', 'pd', 'pd_laki', 'pd_perempuan', 'rombel', 'kabupaten', 'provinsi', 'kode_kabupaten', 'kode_provinsi'],
        'faskes' => ['name', 'lat', 'lng', 'tipe', 'alamat', 'kabupaten', 'provinsi', 'staf', 'kelas', 'tempat_tidur', 'akreditasi', 'source'],
        'destinations' => ['name', 'lat', 'lng', 'jenis', 'desa', 'kelurahan', 'kecamatan', 'jarak_ibukota', 'transportasi', 'deskripsi', 'fasilitas', 'kegiatan', 'kabupaten', 'provinsi'],
    ];

    public function index(Request $request)
    {
        if (!$request->has('layer_slug') && !$request->wantsJson()) {
            return Inertia::render('admin/geografis-facilities');
        }

        $request->validate([
            'layer_slug' => 'required|in:schools,faskes,destinations',
            'search' => 'nullable|string|max:255',
        ]);
        $layer = $request->layer_slug;

        $query = GeografisFacility::with('images')
            ->where('layer_slug', $layer)
            ->orderBy('name');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                    ->orWhereRaw("JSON_UNQUOTE(JSON_EXTRACT(properties, '$.*')) LIKE ?", ["%{$s}%"]);
            });
        }
        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $items = $query->paginate($perPage);

        return response()->json($items);
    }

    public function store(Request $request)
    {
        // Frontend sends properties as JSON string in multipart requests – decode to array before validation
        if ($request->has('properties') && is_string($request->properties)) {
            $decoded = json_decode($request->properties, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $request->merge(['properties' => $decoded]);
            } else {
                $request->merge(['properties' => []]);
            }
        }

        $validated = $request->validate([
            'layer_slug' => 'required|in:schools,faskes,destinations',
            'name' => 'required|string|max:255',
            'lat' => 'required|numeric|between:-90,90',
            'lng' => 'required|numeric|between:-180,180',
            'properties' => 'nullable|array',
            'is_active' => 'boolean',
        ]);
        $this->validateImageUploads($request);

        $facility = GeografisFacility::create([
            'layer_slug' => $validated['layer_slug'],
            'organization' => optional(auth()->user())->organization,
            'created_by' => optional(auth()->user())->id,
            'name' => $validated['name'],
            'lat' => $validated['lat'],
            'lng' => $validated['lng'],
            'properties' => $this->normalizeProperties($validated['properties'] ?? []),
            'is_active' => $validated['is_active'] ?? true,
        ]);

        $this->handleImageUploads($request, $facility);

        return response()->json($facility->load('images'), 201);
    }

    public function update(Request $request, $id)
    {
        $facility = GeografisFacility::findOrFail($id);

        // Decode JSON string properties into array before validation when coming from multipart form-data
        if ($request->has('properties') && is_string($request->properties)) {
            $decoded = json_decode($request->properties, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) {
                $request->merge(['properties' => $decoded]);
            } else {
                $request->merge(['properties' => []]);
            }
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'lat' => 'sometimes|required|numeric|between:-90,90',
            'lng' => 'sometimes|required|numeric|between:-180,180',
            'properties' => 'nullable|array',
            'is_active' => 'boolean',
        ]);

        if (isset($validated['properties'])) {
            $validated['properties'] = $this->normalizeProperties($validated['properties']);
        }
        $facility->fill(array_filter($validated, fn ($v) => $v !== null));
        $facility->save();

        $this->validateImageUploads($request);
        if ($request->has('remove_image_ids')) {
            foreach ((array) $request->remove_image_ids as $imgId) {
                $img = GeografisFacilityImage::where('geografis_facility_id', $facility->id)->find($imgId);
                if ($img) {
                    $img->deleteAndRemoveFile();
                }
            }
        }
        $this->handleImageUploads($request, $facility);

        return response()->json($facility->load('images'));
    }

    public function destroy($id)
    {
        $facility = GeografisFacility::findOrFail($id);
        foreach ($facility->images as $img) {
            $img->deleteAndRemoveFile();
        }
        $facility->delete();
        return response()->json(['message' => 'Deleted']);
    }

    /** Public API: GeoJSON for a layer (used by map) */
    public function geojson(string $layer)
    {
        if (!in_array($layer, GeografisFacility::LAYERS, true)) {
            return response()->json(['type' => 'FeatureCollection', 'features' => []], 200);
        }

        $facilities = GeografisFacility::with('images')
            ->where('layer_slug', $layer)
            ->where('is_active', true)
            ->orderBy('name')
            ->get();

        $features = $facilities->map(fn ($f) => $f->toGeoJsonFeature())->values()->all();

        return response()->json([
            'type' => 'FeatureCollection',
            'features' => $features,
        ], 200, [
            'Content-Type' => 'application/geo+json',
        ]);
    }

    /** Download CSV template for a layer */
    public function downloadTemplate(string $layer): StreamedResponse
    {
        if (!isset(self::LAYER_COLUMNS[$layer])) {
            abort(404);
        }
        $headers = self::LAYER_COLUMNS[$layer];

        return response()->streamDownload(function () use ($headers) {
            $out = fopen('php://output', 'w');
            fputcsv($out, $headers);
            fputcsv($out, array_map(fn ($h) => self::templateExample($h), $headers));
            fclose($out);
        }, "geografis-{$layer}-template.csv", [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    private static function templateExample(string $col): string
    {
        return match ($col) {
            'name' => 'Contoh Nama',
            'lat' => '-3.1879',
            'lng' => '102.3303',
            'fasilitas', 'kegiatan' => 'Item1; Item2; Item3',
            default => '',
        };
    }

    /** Bulk import from CSV (Excel-compatible) – max 10MB, row limit enforced in importFromCsv */
    public function import(Request $request, string $layer)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt|max:10240',
        ]);

        if (!isset(self::LAYER_COLUMNS[$layer])) {
            return response()->json(['message' => 'Invalid layer'], 422);
        }

        return $this->importFromCsv($request->file('file'), $layer);
    }

    private function importFromCsv($file, string $layer): \Illuminate\Http\JsonResponse
    {
        $path = $file->getRealPath();
        $rows = array_map('str_getcsv', file($path));
        if (empty($rows)) {
            return response()->json(['message' => 'File is empty', 'created' => 0, 'errors' => []], 422);
        }
        $maxRows = 5000;
        if (count($rows) > $maxRows + 1) {
            $rows = array_slice($rows, 0, $maxRows + 1);
        }
        $headers = array_map('trim', $rows[0]);
        $nameIdx = array_search('name', $headers, true);
        $latIdx = array_search('lat', $headers, true);
        $lngIdx = array_search('lng', $headers, true);
        if ($nameIdx === false || $latIdx === false || $lngIdx === false) {
            return response()->json(['message' => 'CSV must have columns: name, lat, lng', 'created' => 0, 'errors' => []], 422);
        }

        $expected = self::LAYER_COLUMNS[$layer];
        $created = 0;
        $errors = [];

        foreach (array_slice($rows, 1) as $i => $row) {
            $assoc = array_combine($headers, array_pad($row, count($headers), ''));
            if ($assoc === false) {
                continue;
            }
            $name = trim($assoc['name'] ?? '');
            $lat = trim($assoc['lat'] ?? '');
            $lng = trim($assoc['lng'] ?? '');
            if ($name === '' || $lat === '' || $lng === '') {
                $errors[] = "Row " . ($i + 2) . ": name, lat, lng required";
                continue;
            }
            $lat = (float) str_replace(',', '.', $lat);
            $lng = (float) str_replace(',', '.', $lng);
            $properties = [];
            foreach ($expected as $col) {
                if (in_array($col, ['name', 'lat', 'lng'], true)) {
                    continue;
                }
                $val = trim($assoc[$col] ?? '');
                if ($val === '') {
                    continue;
                }
                if (in_array($col, ['fasilitas', 'kegiatan'], true)) {
                    $properties[$col] = array_map('trim', preg_split('/[;,]/', $val));
                } elseif (in_array($col, ['ptk', 'ptk_laki', 'ptk_perempuan', 'pd', 'pd_laki', 'pd_perempuan', 'rombel', 'staf', 'tempat_tidur'], true)) {
                    $properties[$col] = is_numeric($val) ? (float) $val : $val;
                } else {
                    $properties[$col] = $val;
                }
            }
            try {
                GeografisFacility::create([
                    'layer_slug' => $layer,
                    'organization' => optional(auth()->user())->organization,
                    'created_by' => optional(auth()->user())->id,
                    'name' => $name,
                    'lat' => $lat,
                    'lng' => $lng,
                    'properties' => $properties,
                    'is_active' => true,
                ]);
                $created++;
            } catch (\Throwable $e) {
                $errors[] = "Row " . ($i + 2) . ": " . $e->getMessage();
            }
        }

        return response()->json(['message' => "Imported {$created} facilities", 'created' => $created, 'errors' => $errors]);
    }

    private function normalizeProperties(array $properties): array
    {
        foreach (['fasilitas', 'kegiatan'] as $key) {
            if (isset($properties[$key]) && is_string($properties[$key])) {
                $properties[$key] = array_values(array_filter(array_map('trim', preg_split('/[;\n]/', $properties[$key]))));
            }
        }
        return $properties;
    }

    private function validateImageUploads(Request $request): void
    {
        if (!$request->hasFile('images')) {
            return;
        }
        $files = $request->file('images');
        if (!is_array($files)) {
            $files = [$files];
        }
        if (count($files) > 10) {
            abort(422, 'Maximum 10 images per facility.');
        }
        $request->validate([
            'images.*' => 'image|mimes:jpeg,png,gif,webp|max:5120',
        ], [
            'images.*.image' => 'Each file must be an image (jpeg, png, gif, webp).',
            'images.*.max' => 'Each image must not exceed 5MB.',
        ]);
    }

    private function handleImageUploads(Request $request, GeografisFacility $facility): void
    {
        if (!$request->hasFile('images')) {
            return;
        }
        $order = $facility->images()->max('sort_order') ?? 0;
        $allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
        foreach ($request->file('images') as $file) {
            if ($file->isValid() && in_array($file->getMimeType(), $allowed, true)) {
                GeografisFacilityImage::storeUpload($facility, $file, $order++, null);
            }
        }
    }
}
