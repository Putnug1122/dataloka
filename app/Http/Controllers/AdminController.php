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
    private function isSuperAdmin(): bool
    {
        return auth()->user()?->isSuperAdmin() ?? false;
    }

    private function approvalNotice(?array $extra = null): array
    {
        $base = [
            'approval_notice' => 'Submitted for super admin approval. Changes apply after approval.',
        ];

        return $extra ? array_merge($base, $extra) : $base;
    }

    private function assertSuperAdminForApprovalActions(): void
    {
        abort_unless($this->isSuperAdmin(), 403, 'Only super admins can perform this action.');
    }

    // Data Categories
    public function categories(Request $request)
    {
        $query = DataCategory::query()->with(['submitter:id,name', 'reviewer:id,name']);

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        if ($request->filled('approval_status')) {
            $request->validate(['approval_status' => 'in:approved,pending,rejected']);
            $query->where('approval_status', $request->approval_status);
        }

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

        if ($this->isSuperAdmin()) {
            $category = DataCategory::create([
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']),
                'description' => $validated['description'] ?? null,
                'display_order' => $validated['display_order'] ?? 0,
                'is_active' => $validated['is_active'] ?? true,
                'created_by' => auth()->user()?->organization ?? 'bps',
                'approval_status' => DataCategory::APPROVAL_APPROVED,
            ]);

            return response()->json($category->load(['submitter:id,name', 'reviewer:id,name']), 201);
        }

        $category = DataCategory::create([
            'name' => $validated['name'],
            'slug' => Str::slug($validated['name']),
            'description' => $validated['description'] ?? null,
            'display_order' => $validated['display_order'] ?? 0,
            'is_active' => $validated['is_active'] ?? true,
            'created_by' => auth()->user()?->organization ?? 'bps',
            'approval_status' => DataCategory::APPROVAL_PENDING,
            'submitted_by' => auth()->id(),
        ]);

        return response()->json(
            array_merge(
                $category->fresh(['submitter:id,name', 'reviewer:id,name'])->toArray(),
                $this->approvalNotice()
            ),
            201
        );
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

        if ($this->isSuperAdmin()) {
            $category->update([
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']),
                'description' => $validated['description'] ?? null,
                'display_order' => $validated['display_order'] ?? 0,
                'is_active' => $validated['is_active'] ?? true,
                'pending_changes' => null,
                'rejection_reason' => null,
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        if ($category->approval_status === DataCategory::APPROVAL_PENDING) {
            $category->update([
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']),
                'description' => $validated['description'] ?? null,
                'display_order' => $validated['display_order'] ?? 0,
                'is_active' => $validated['is_active'] ?? true,
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        if ($category->approval_status === DataCategory::APPROVAL_APPROVED) {
            $category->update([
                'pending_changes' => [
                    'name' => $validated['name'],
                    'description' => $validated['description'] ?? null,
                    'display_order' => $validated['display_order'] ?? 0,
                    'is_active' => $validated['is_active'] ?? true,
                ],
                'submitted_by' => auth()->id(),
                'rejection_reason' => null,
            ]);

            return response()->json(
                array_merge(
                    $category->fresh(['submitter:id,name', 'reviewer:id,name'])->toArray(),
                    $this->approvalNotice()
                )
            );
        }

        return response()->json(['message' => 'Cannot edit a rejected category.'], 422);
    }

    public function approveCategory($id)
    {
        $this->assertSuperAdminForApprovalActions();
        $category = DataCategory::findOrFail($id);

        if ($category->approval_status === DataCategory::APPROVAL_PENDING) {
            $category->update([
                'approval_status' => DataCategory::APPROVAL_APPROVED,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
                'rejection_reason' => null,
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        if ($category->pending_changes) {
            $changes = $category->pending_changes;
            $category->update([
                'name' => $changes['name'],
                'slug' => Str::slug($changes['name']),
                'description' => $changes['description'] ?? null,
                'display_order' => $changes['display_order'] ?? 0,
                'is_active' => $changes['is_active'] ?? true,
                'pending_changes' => null,
                'rejection_reason' => null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to approve for this category.'], 422);
    }

    public function rejectCategory(Request $request, $id)
    {
        $this->assertSuperAdminForApprovalActions();
        $validated = $request->validate([
            'reason' => 'nullable|string|max:2000',
        ]);
        $category = DataCategory::findOrFail($id);

        if ($category->approval_status === DataCategory::APPROVAL_PENDING) {
            $category->update([
                'approval_status' => DataCategory::APPROVAL_REJECTED,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        if ($category->pending_changes) {
            $category->update([
                'pending_changes' => null,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($category->fresh(['submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to reject for this category.'], 422);
    }

    public function deleteCategory($id)
    {
        $category = DataCategory::findOrFail($id);

        if (! $this->isSuperAdmin()) {
            if (! in_array($category->approval_status, [DataCategory::APPROVAL_PENDING, DataCategory::APPROVAL_REJECTED], true)) {
                return response()->json([
                    'message' => 'Only super admins can delete approved categories.',
                ], 403);
            }
        }

        $category->delete();

        return response()->json(['message' => 'Category deleted successfully']);
    }

    // Data Indicators
    public function indicators(Request $request)
    {
        $query = DataIndicator::with(['category', 'submitter:id,name', 'reviewer:id,name']);

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

        if ($request->filled('approval_status')) {
            $request->validate(['approval_status' => 'in:approved,pending,rejected']);
            $query->where('approval_status', $request->approval_status);
        }

        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $indicators = $query->orderBy('display_order')->orderBy('name')->paginate($perPage);

        return response()->json($indicators);
    }

    public function storeIndicator(Request $request)
    {
        $validated = $request->validate([
            'category_id' => [
                'required',
                Rule::exists('data_categories', 'id')->where(fn ($q) => $q->where('approval_status', DataCategory::APPROVAL_APPROVED)),
            ],
            'name' => ['required', 'string', 'max:255', Rule::unique('data_indicators', 'name')],
            'description' => 'nullable|string|max:5000',
            'unit' => 'nullable|string|max:100',
            'data_type' => 'required|string|max:50',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
            'metadata' => 'nullable|array',
        ]);

        if ($this->isSuperAdmin()) {
            $indicator = DataIndicator::create([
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
                'approval_status' => DataIndicator::APPROVAL_APPROVED,
            ]);

            return response()->json($indicator->load(['category', 'submitter:id,name', 'reviewer:id,name']), 201);
        }

        $indicator = DataIndicator::create([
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
            'approval_status' => DataIndicator::APPROVAL_PENDING,
            'submitted_by' => auth()->id(),
        ]);

        return response()->json(
            array_merge(
                $indicator->fresh(['category', 'submitter:id,name', 'reviewer:id,name'])->toArray(),
                $this->approvalNotice()
            ),
            201
        );
    }

    public function updateIndicator(Request $request, $id)
    {
        $indicator = DataIndicator::findOrFail($id);

        $validated = $request->validate([
            'category_id' => [
                'required',
                Rule::exists('data_categories', 'id')->where(fn ($q) => $q->where('approval_status', DataCategory::APPROVAL_APPROVED)),
            ],
            'name' => ['required', 'string', 'max:255', Rule::unique('data_indicators', 'name')->ignore($indicator->id)],
            'description' => 'nullable|string|max:5000',
            'unit' => 'nullable|string|max:100',
            'data_type' => 'required|string|max:50',
            'display_order' => 'nullable|integer|min:0|max:10000',
            'is_active' => 'boolean',
            'metadata' => 'nullable|array',
        ]);

        if ($this->isSuperAdmin()) {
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
                'pending_changes' => null,
                'rejection_reason' => null,
            ]);

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($indicator->approval_status === DataIndicator::APPROVAL_PENDING) {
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

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($indicator->approval_status === DataIndicator::APPROVAL_APPROVED) {
            $indicator->update([
                'pending_changes' => [
                    'category_id' => $validated['category_id'],
                    'name' => $validated['name'],
                    'description' => $validated['description'] ?? null,
                    'unit' => $validated['unit'] ?? null,
                    'data_type' => $validated['data_type'] ?? null,
                    'display_order' => $validated['display_order'] ?? 0,
                    'is_active' => $validated['is_active'] ?? true,
                    'metadata' => $validated['metadata'] ?? null,
                ],
                'submitted_by' => auth()->id(),
                'rejection_reason' => null,
            ]);

            return response()->json(
                array_merge(
                    $indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name'])->toArray(),
                    $this->approvalNotice()
                )
            );
        }

        return response()->json(['message' => 'Cannot edit a rejected indicator.'], 422);
    }

    public function approveIndicator($id)
    {
        $this->assertSuperAdminForApprovalActions();
        $indicator = DataIndicator::findOrFail($id);

        if ($indicator->approval_status === DataIndicator::APPROVAL_PENDING) {
            $indicator->update([
                'approval_status' => DataIndicator::APPROVAL_APPROVED,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
                'rejection_reason' => null,
            ]);

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($indicator->pending_changes) {
            $changes = $indicator->pending_changes;
            $indicator->update([
                'category_id' => $changes['category_id'],
                'name' => $changes['name'],
                'slug' => Str::slug($changes['name']),
                'description' => $changes['description'] ?? null,
                'unit' => $changes['unit'] ?? null,
                'data_type' => $changes['data_type'] ?? null,
                'display_order' => $changes['display_order'] ?? 0,
                'is_active' => $changes['is_active'] ?? true,
                'metadata' => $changes['metadata'] ?? null,
                'pending_changes' => null,
                'rejection_reason' => null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to approve for this indicator.'], 422);
    }

    public function rejectIndicator(Request $request, $id)
    {
        $this->assertSuperAdminForApprovalActions();
        $validated = $request->validate([
            'reason' => 'nullable|string|max:2000',
        ]);
        $indicator = DataIndicator::findOrFail($id);

        if ($indicator->approval_status === DataIndicator::APPROVAL_PENDING) {
            $indicator->update([
                'approval_status' => DataIndicator::APPROVAL_REJECTED,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($indicator->pending_changes) {
            $indicator->update([
                'pending_changes' => null,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($indicator->fresh()->load(['category', 'submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to reject for this indicator.'], 422);
    }

    public function deleteIndicator($id)
    {
        $indicator = DataIndicator::findOrFail($id);

        if (! $this->isSuperAdmin()) {
            if (! in_array($indicator->approval_status, [DataIndicator::APPROVAL_PENDING, DataIndicator::APPROVAL_REJECTED], true)) {
                return response()->json([
                    'message' => 'Only super admins can delete approved indicators.',
                ], 403);
            }
        }

        $indicator->delete();

        return response()->json(['message' => 'Indicator deleted successfully']);
    }

    // Data Values
    public function values(Request $request)
    {
        $query = DataValue::with(['indicator.category', 'submitter:id,name', 'reviewer:id,name']);

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('year', 'like', "%{$search}%")
                    ->orWhereHas('indicator', function ($iq) use ($search) {
                        $iq->where('name', 'like', "%{$search}%");
                    });
            });
        }

        if ($request->has('indicator_id') && $request->indicator_id) {
            $query->where('indicator_id', $request->indicator_id);
        }

        if ($request->has('year') && $request->year) {
            $query->where('year', $request->year);
        }

        if ($request->filled('approval_status')) {
            $request->validate(['approval_status' => 'in:approved,pending,rejected']);
            $query->where('approval_status', $request->approval_status);
        }

        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));
        $values = $query->orderBy('year', 'desc')->orderBy('created_at', 'desc')->paginate($perPage);

        return response()->json($values);
    }

    public function storeValue(Request $request)
    {
        $maxYear = now()->year + 1;
        $validated = $request->validate([
            'indicator_id' => [
                'required',
                Rule::exists('data_indicators', 'id')->where(fn ($q) => $q->where('approval_status', DataIndicator::APPROVAL_APPROVED)),
            ],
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

        if ($this->isSuperAdmin()) {
            $value = DataValue::create([
                'indicator_id' => $validated['indicator_id'],
                'year' => $validated['year'],
                'value' => $validated['value'],
                'metadata' => $validated['metadata'] ?? null,
                'created_by' => auth()->user()?->organization ?? 'bps',
                'approval_status' => DataValue::APPROVAL_APPROVED,
            ]);

            return response()->json($value->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']), 201);
        }

        $value = DataValue::create([
            'indicator_id' => $validated['indicator_id'],
            'year' => $validated['year'],
            'value' => $validated['value'],
            'metadata' => $validated['metadata'] ?? null,
            'created_by' => auth()->user()?->organization ?? 'bps',
            'approval_status' => DataValue::APPROVAL_PENDING,
            'submitted_by' => auth()->id(),
        ]);

        return response()->json(
            array_merge(
                $value->fresh(['indicator.category', 'submitter:id,name', 'reviewer:id,name'])->toArray(),
                $this->approvalNotice()
            ),
            201
        );
    }

    public function updateValue(Request $request, $id)
    {
        $value = DataValue::findOrFail($id);

        $maxYear = now()->year + 1;
        $validated = $request->validate([
            'indicator_id' => [
                'required',
                Rule::exists('data_indicators', 'id')->where(fn ($q) => $q->where('approval_status', DataIndicator::APPROVAL_APPROVED)),
            ],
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

        if ($this->isSuperAdmin()) {
            $value->update([
                'indicator_id' => $validated['indicator_id'],
                'year' => $validated['year'],
                'value' => $validated['value'],
                'metadata' => $validated['metadata'] ?? null,
                'pending_changes' => null,
                'rejection_reason' => null,
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($value->approval_status === DataValue::APPROVAL_PENDING) {
            $value->update([
                'indicator_id' => $validated['indicator_id'],
                'year' => $validated['year'],
                'value' => $validated['value'],
                'metadata' => $validated['metadata'] ?? null,
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($value->approval_status === DataValue::APPROVAL_APPROVED) {
            $value->update([
                'pending_changes' => [
                    'indicator_id' => $validated['indicator_id'],
                    'year' => $validated['year'],
                    'value' => $validated['value'],
                    'metadata' => $validated['metadata'] ?? null,
                ],
                'submitted_by' => auth()->id(),
                'rejection_reason' => null,
            ]);

            return response()->json(
                array_merge(
                    $value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name'])->toArray(),
                    $this->approvalNotice()
                )
            );
        }

        return response()->json(['message' => 'Cannot edit a rejected value.'], 422);
    }

    public function approveValue($id)
    {
        $this->assertSuperAdminForApprovalActions();
        $value = DataValue::findOrFail($id);

        if ($value->approval_status === DataValue::APPROVAL_PENDING) {
            $value->update([
                'approval_status' => DataValue::APPROVAL_APPROVED,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
                'rejection_reason' => null,
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($value->pending_changes) {
            $changes = $value->pending_changes;
            $value->update([
                'indicator_id' => $changes['indicator_id'],
                'year' => $changes['year'],
                'value' => $changes['value'],
                'metadata' => $changes['metadata'] ?? null,
                'pending_changes' => null,
                'rejection_reason' => null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to approve for this value.'], 422);
    }

    public function rejectValue(Request $request, $id)
    {
        $this->assertSuperAdminForApprovalActions();
        $validated = $request->validate([
            'reason' => 'nullable|string|max:2000',
        ]);
        $value = DataValue::findOrFail($id);

        if ($value->approval_status === DataValue::APPROVAL_PENDING) {
            $value->update([
                'approval_status' => DataValue::APPROVAL_REJECTED,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        if ($value->pending_changes) {
            $value->update([
                'pending_changes' => null,
                'rejection_reason' => $validated['reason'] ?? null,
                'reviewed_by' => auth()->id(),
                'reviewed_at' => now(),
            ]);

            return response()->json($value->fresh()->load(['indicator.category', 'submitter:id,name', 'reviewer:id,name']));
        }

        return response()->json(['message' => 'Nothing to reject for this value.'], 422);
    }

    public function deleteValue($id)
    {
        $value = DataValue::findOrFail($id);

        if (! $this->isSuperAdmin()) {
            if (! in_array($value->approval_status, [DataValue::APPROVAL_PENDING, DataValue::APPROVAL_REJECTED], true)) {
                return response()->json([
                    'message' => 'Only super admins can delete approved values.',
                ], 403);
            }
        }

        $value->delete();

        return response()->json(['message' => 'Value deleted successfully']);
    }

    // Testimonials
    public function testimonials(Request $request)
    {
        $query = Testimonial::query();

        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->has('is_approved') && $request->is_approved !== '') {
            $query->where('is_approved', $request->is_approved === 'true');
        }

        if ($request->has('is_active') && $request->is_active !== '') {
            $query->where('is_active', $request->is_active === 'true');
        }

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
        $testimonial->is_active = ! $testimonial->is_active;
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
        $categories = DataCategory::approvedForPublic()
            ->where('is_active', true)
            ->orderBy('display_order')
            ->orderBy('name')
            ->get(['id', 'name']);

        return response()->json($categories);
    }

    public function getIndicators(Request $request)
    {
        $query = DataIndicator::approvedForPublic()
            ->where('is_active', true)
            ->orderBy('display_order')
            ->orderBy('name');

        if ($request->has('category_id') && $request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        $indicators = $query->get(['id', 'name', 'category_id']);

        return response()->json($indicators);
    }

    public function index()
    {
        return Inertia::render('admin/index');
    }
}
