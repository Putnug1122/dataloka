<?php

namespace App\Http\Controllers;

use App\Models\DataCategory;
use App\Models\DataIndicator;
use App\Models\DataValue;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;
use Inertia\Response;

class SuperAdminDataApprovalController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('super-admin/data-approvals');
    }

    /**
     * Categories, indicators, and values that need super-admin review:
     * new rows with status pending, or approved rows with a pending_changes payload.
     */
    public function pending(): JsonResponse
    {
        $categories = DataCategory::query()
            ->where(function ($q) {
                $q->where('approval_status', DataCategory::APPROVAL_PENDING)
                    ->orWhereNotNull('pending_changes');
            })
            ->with(['submitter:id,name', 'reviewer:id,name'])
            ->orderByDesc('updated_at')
            ->get();

        $indicators = DataIndicator::query()
            ->where(function ($q) {
                $q->where('approval_status', DataIndicator::APPROVAL_PENDING)
                    ->orWhereNotNull('pending_changes');
            })
            ->with(['category', 'submitter:id,name', 'reviewer:id,name'])
            ->orderByDesc('updated_at')
            ->get();

        $values = DataValue::query()
            ->where(function ($q) {
                $q->where('approval_status', DataValue::APPROVAL_PENDING)
                    ->orWhereNotNull('pending_changes');
            })
            ->with(['indicator.category', 'submitter:id,name', 'reviewer:id,name'])
            ->orderByDesc('updated_at')
            ->get();

        return response()->json([
            'categories' => $categories,
            'indicators' => $indicators,
            'values' => $values,
            'counts' => [
                'categories' => $categories->count(),
                'indicators' => $indicators->count(),
                'values' => $values->count(),
                'total' => $categories->count() + $indicators->count() + $values->count(),
            ],
        ]);
    }
}
