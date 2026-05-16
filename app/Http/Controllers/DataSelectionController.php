<?php

namespace App\Http\Controllers;

use App\Models\DataCategory;
use App\Models\DataIndicator;
use App\Models\DataValue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DataSelectionController extends Controller
{
    public function index()
    {
        return Inertia::render('data-selection');
    }

    public function api(Request $request): JsonResponse
    {
        try {
            $selectedMetrics = $request->get('selectedMetrics', '');
            $selectedCategories = $request->get('selectedCategories', '');
            $selectedOrganizations = $request->get('organizations', '');

            // Parse selected metrics and categories
            $metricsArray = $selectedMetrics ? explode(',', $selectedMetrics) : [];
            $categoriesArray = $selectedCategories ? explode(',', $selectedCategories) : [];
            $organizationsArray = $selectedOrganizations ? array_values(array_filter(explode(',', $selectedOrganizations))) : [];

            // Build query for indicators (only super-admin–approved data is public)
            $query = DataIndicator::where('is_active', true)
                ->where('approval_status', DataIndicator::APPROVAL_APPROVED)
                ->whereHas('category', function ($q) {
                    $q->where('approval_status', DataCategory::APPROVAL_APPROVED);
                })
                ->with('category');

            // If specific metrics are requested, filter by them
            if (count($metricsArray) > 0) {
                $query->whereIn('slug', $metricsArray);
            }

            // If specific categories are requested, filter by them
            if (count($categoriesArray) > 0) {
                $query->whereHas('category', function ($q) use ($categoriesArray) {
                    $q->whereIn('slug', $categoriesArray);
                });
            }

            // If specific organizations are requested, filter by organization in created_by
            if (count($organizationsArray) > 0) {
                $query->whereIn('created_by', $organizationsArray);
            }

            $indicators = $query->orderBy('display_order')
                ->get()
                ->map(function ($indicator) {
                    return [
                        'id' => $indicator->id,
                        'name' => $indicator->name,
                        'slug' => $indicator->slug,
                        'description' => $indicator->description,
                        'unit' => $indicator->unit,
                        'dataType' => $indicator->data_type,
                        'displayOrder' => $indicator->display_order,
                        'categoryId' => $indicator->category_id,
                        'categoryName' => $indicator->category->name ?? null,
                        'categorySlug' => $indicator->category->slug ?? null,
                        'categoryDescription' => $indicator->category->description ?? null,
                        'categoryDisplayOrder' => $indicator->category->display_order ?? 0,
                        'organization' => $indicator->created_by,
                    ];
                });

            // Provide list of organizations available in the dataset
            $organizations = DataIndicator::query()
                ->where('approval_status', DataIndicator::APPROVAL_APPROVED)
                ->whereNotNull('created_by')
                ->where('created_by', '!=', '')
                ->distinct()
                ->orderBy('created_by')
                ->pluck('created_by')
                ->values()
                ->toArray();

            if ($indicators->isEmpty()) {
                return response()->json([
                    'success' => true,
                    'data' => [
                        'organizations' => $organizations,
                        'categories' => [],
                        'indicators' => [],
                        'values' => [],
                        'transformedData' => [],
                        'dataLabels' => [],
                    ],
                ]);
            }

            $indicatorIds = $indicators->pluck('id')->toArray();

            // Get all data values for these indicators
            $values = DataValue::whereIn('indicator_id', $indicatorIds)
                ->where('approval_status', DataValue::APPROVAL_APPROVED)
                ->orderBy('year')
                ->get()
                ->map(function ($value) {
                    return [
                        'id' => $value->id,
                        'indicatorId' => $value->indicator_id,
                        'year' => $value->year,
                        'value' => (float) $value->value,
                    ];
                });

            // Group indicators by categories
            $categoriesMap = [];
            foreach ($indicators as $indicator) {
                $categoryKey = $indicator['categorySlug'];
                if (!isset($categoriesMap[$categoryKey])) {
                    $categoriesMap[$categoryKey] = [
                        'id' => $indicator['categoryId'],
                        'name' => $indicator['categoryName'],
                        'slug' => $categoryKey,
                        'description' => $indicator['categoryDescription'],
                        'displayOrder' => $indicator['categoryDisplayOrder'],
                        'indicators' => [],
                    ];
                }
                $categoriesMap[$categoryKey]['indicators'][] = $indicator;
            }

            // Sort categories by display order
            usort($categoriesMap, fn($a, $b) => $a['displayOrder'] <=> $b['displayOrder']);

            // Sort indicators within each category
            foreach ($categoriesMap as &$category) {
                usort($category['indicators'], fn($a, $b) => ($a['displayOrder'] ?? 0) <=> ($b['displayOrder'] ?? 0));
            }

            // Transform data for chart usage
            $transformedData = [];
            $dataLabels = [];

            // Create a map of indicator slugs to names for labels
            foreach ($indicators as $indicator) {
                $dataLabels[$indicator['slug']] = $indicator['name'];
            }

            // Group values by year
            $valuesByYear = [];
            foreach ($values as $value) {
                $indicator = collect($indicators)->firstWhere('id', $value['indicatorId']);
                if (!$indicator) continue;

                $year = $value['year'];
                if (!isset($valuesByYear[$year])) {
                    $valuesByYear[$year] = [];
                }
                $valuesByYear[$year][$indicator['slug']] = $value['value'];
            }

            // Convert to array format
            foreach ($valuesByYear as $year => $yearData) {
                $yearObject = ['year' => $year];
                foreach ($yearData as $slug => $value) {
                    $yearObject[$slug] = $value;
                }
                $transformedData[] = $yearObject;
            }

            // Sort by year
            usort($transformedData, fn($a, $b) => $a['year'] <=> $b['year']);

            return response()->json([
                'success' => true,
                'data' => [
                    'organizations' => $organizations,
                    'categories' => array_values($categoriesMap),
                    'indicators' => $indicators->toArray(),
                    'values' => $values->toArray(),
                    'transformedData' => $transformedData,
                    'dataLabels' => $dataLabels,
                ],
            ]);
        } catch (\Exception $e) {
            \Log::error('Error fetching selection data: ' . $e->getMessage());
            return response()->json(
                [
                    'success' => false,
                    'error' => 'Failed to fetch data',
                ],
                500
            );
        }
    }
}
