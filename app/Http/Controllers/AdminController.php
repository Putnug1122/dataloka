<?php

namespace App\Http\Controllers;

use App\Models\DataCategory;
use App\Models\DataIndicator;
use App\Models\DataValue;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index()
    {
        return Inertia::render('admin/index');
    }

    // Data Categories
    public function categories(Request $request)
    {
        $query = DataCategory::query();

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by is_active
        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        // Pagination (cap to prevent DoS)
        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $categories = $query->orderBy('display_order')->orderBy('name')->paginate($perPage);

        return response()->json($categories);
    }

    public function storeCategory(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
        ]);

        $category = DataCategory::create([
            'id' => (string) Str::uuid(),
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
            'created_by' => auth()->user()?->organization ?? 'bps',
        ]);

        return response()->json($category, 201);
    }

    public function updateCategory(Request $request, $id)
    {
        $category = DataCategory::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:2000',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
        ]);

        return response()->json($category);
    }

    public function deleteCategory($id)
    {
        $category = DataCategory::findOrFail($id);
        $category->delete();

        return response()->json(['message' => 'Category deleted successfully']);
    }

    // Data Indicators
    public function indicators(Request $request)
    {
        $query = DataIndicator::with('category');

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by category
        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        // Filter by is_active
        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        // Pagination (cap to prevent DoS)
        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $indicators = $query->orderBy('display_order')->orderBy('name')->paginate($perPage);

        return response()->json($indicators);
    }

    public function storeIndicator(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:data_categories,id',
            'name' => ['required', 'string', 'max:255', Rule::unique('data_indicators', 'name')],
            'description' => 'nullable|string|max:5000',
            'unit' => 'nullable|string|max:100',
            'data_type' => 'required|string|max:50',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
            'metadata' => 'nullable|array',
        ]);

        $indicator = DataIndicator::create([
            'id' => (string) Str::uuid(),
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
            'unit' => $validated['unit'] ?? null,
            'data_type' => $validated['data_type'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
            'metadata' => $validated['metadata'] ?? null,
            'created_by' => auth()->user()?->organization ?? 'bps',
        ]);

        return response()->json($indicator->load('category'), 201);
    }

    public function updateIndicator(Request $request, $id)
    {
        $indicator = DataIndicator::findOrFail($id);

        $validated = $request->validate([
            'category_id' => 'required|exists:data_categories,id',
            'name' => ['required', 'string', 'max:255', Rule::unique('data_indicators', 'name')->ignore($indicator->id)],
            'description' => 'nullable|string|max:5000',
            'unit' => 'nullable|string|max:100',
            'data_type' => 'required|string|max:50',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
            'metadata' => 'nullable|array',
        ]);

        $indicator->update([
            'category_id' => $validated['category_id'],
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
            'unit' => $validated['unit'] ?? null,
            'data_type' => $validated['data_type'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
            'metadata' => $validated['metadata'] ?? null,
        ]);

        return response()->json($indicator->load('category'));
    }

    public function deleteIndicator($id)
    {
        $indicator = DataIndicator::findOrFail($id);
        $indicator->delete();

        return response()->json(['message' => 'Indicator deleted successfully']);
    }

    // Data Values
    public function values(Request $request)
    {
        $query = DataValue::with('indicator.category');

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('year', 'like', "%{$search}%")
                  ->orWhereHas('indicator', function ($iq) use ($search) {
                      $iq->where('name', 'like', "%{$search}%");
                  });
            });
        }

        // Filter by indicator
        if ($request->has('indicator_id') && $request->indicator_id) {
            $query->where('indicator_id', $request->indicator_id);
        }

        // Filter by year
        if ($request->has('year') && $request->year) {
            $query->where('year', $request->year);
        }

        // Pagination (cap to prevent DoS)
        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $values = $query->orderBy('year', 'desc')->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($values);
    }

    public function storeValue(Request $request)
    {
        $maxYear = now()->year + 1;
        $validated = $request->validate([
            'indicator_id' => 'required|exists:data_indicators,id',
            'year' => [
                'required',
                'integer',
                'min:1900',
                "max:{$maxYear}",
                Rule::unique('data_values', 'year')->where(fn ($q) => $q->where('indicator_id', $request->input('indicator_id'))),
            ],
            'value' => 'required|numeric',
            'metadata' => 'nullable|array',
        ]);

        $value = DataValue::create([
            'id' => (string) Str::uuid(),
            'indicator_id' => $validated['indicator_id'],
            'year' => $validated['year'],
            'value' => $validated['value'],
            'metadata' => $validated['metadata'] ?? null,
            'created_by' => auth()->user()?->organization ?? 'bps',
        ]);

        return response()->json($value->load('indicator.category'), 201);
    }

    public function updateValue(Request $request, $id)
    {
        $value = DataValue::findOrFail($id);

        $maxYear = now()->year + 1;
        $validated = $request->validate([
            'indicator_id' => 'required|exists:data_indicators,id',
            'year' => [
                'required',
                'integer',
                'min:1900',
                "max:{$maxYear}",
                Rule::unique('data_values', 'year')
                    ->ignore($value->id)
                    ->where(fn ($q) => $q->where('indicator_id', $request->input('indicator_id'))),
            ],
            'value' => 'required|numeric',
            'metadata' => 'nullable|array',
        ]);

        $value->update([
            'indicator_id' => $validated['indicator_id'],
            'year' => $validated['year'],
            'value' => $validated['value'],
            'metadata' => $validated['metadata'] ?? null,
        ]);

        return response()->json($value->load('indicator.category'));
    }

    public function deleteValue($id)
    {
        $value = DataValue::findOrFail($id);
        $value->delete();

        return response()->json(['message' => 'Value deleted successfully']);
    }

    // Testimonials
    public function testimonials(Request $request)
    {
        $query = Testimonial::query();

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Filter by is_approved
        if ($request->has('is_approved') && $request->is_approved !== '') {
            $query->where('is_approved', $request->is_approved === 'true');
        }

        // Filter by is_active
        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        // Pagination (cap to prevent DoS)
        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $testimonials = $query->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($testimonials);
    }

    public function updateTestimonial(Request $request, $id)
    {
        $testimonial = Testimonial::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'rating' => 'required|integer|min:1|max:5',
            'is_approved' => 'boolean',
            'is_active' => 'boolean',
        ]);

        $testimonial->update($validated);

        return response()->json($testimonial);
    }

    public function toggleTestimonialVisibility($id)
    {
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->is_active = !$testimonial->is_active;
        $testimonial->save();

        return response()->json($testimonial);
    }

    public function deleteTestimonial($id)
    {
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted successfully']);
    }

    // Helper methods for dropdowns
    public function getCategories()
    {
        $categories = DataCategory::where('is_active', true)
            ->orderBy('display_order')
            ->orderBy('name')
            ->get(['id', 'name']);

        return response()->json($categories);
    }

    public function getIndicators(Request $request)
    {
        $query = DataIndicator::where('is_active', true)
            ->orderBy('display_order')
            ->orderBy('name');

        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $indicators = $query->get(['id', 'name', 'category_id']);

        return response()->json($indicators);
    }
}
