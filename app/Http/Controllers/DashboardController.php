<?php

namespace App\Http\Controllers;

use App\Models\DataCategory;
use App\Models\DataIndicator;
use App\Models\DataValue;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            // Get ALL indicators first (remove is_active filter for debugging)
            $allIndicators = DataIndicator::orderBy('display_order', 'asc')
                ->where('approval_status', DataIndicator::APPROVAL_APPROVED)
                ->whereHas('category', fn ($q) => $q->where('approval_status', DataCategory::APPROVAL_APPROVED))
                ->get();
            
            Log::info('Total indicators in database: ' . $allIndicators->count());
            Log::info('Active indicators: ' . $allIndicators->where('is_active', true)->count());
            Log::info('Inactive indicators: ' . $allIndicators->where('is_active', false)->count());
            
            // Log some indicator IDs
            Log::info('Sample indicator IDs: ' . $allIndicators->take(3)->pluck('id')->toJson());

            // Get only active indicators
            $indicators = $allIndicators->where('is_active', true)->keyBy('id');

            // Get all data values ordered by year (approved only)
            $values = DataValue::where('approval_status', DataValue::APPROVAL_APPROVED)
                ->orderBy('year', 'asc')
                ->get();

            Log::info('Data values count: ' . $values->count());
            
            // Log sample value indicator_ids
            Log::info('Sample value indicator_ids: ' . $values->take(3)->pluck('indicator_id')->toJson());

            // Group data by year
            $dataByYear = [];
            $foundCount = 0;
            $notFoundCount = 0;

            foreach ($values as $value) {
                // Find the indicator for this value
                $indicator = $indicators->get($value->indicator_id);
                
                if (!$indicator) {
                    $notFoundCount++;
                    if ($notFoundCount <= 5) { // Only log first 5
                        Log::warning("Indicator not found - indicator_id: {$value->indicator_id}");
                    }
                    continue;
                }

                $foundCount++;
                $year = $value->year;
                $numericValue = (float) $value->value;

                // Initialize year data if not exists
                if (!isset($dataByYear[$year])) {
                    $dataByYear[$year] = ['year' => $year];
                }

                // Map indicator slug to chart data property
                $slug = $indicator->slug;
                $dataByYear[$year][$slug] = $numericValue;
            }

            Log::info("Values matched: {$foundCount}, not matched: {$notFoundCount}");

            // Convert to array and sort by year
            $transformedData = array_values($dataByYear);
            usort($transformedData, fn($a, $b) => $a['year'] <=> $b['year']);

            Log::info('Transformed data count: ' . count($transformedData));
            
            if (count($transformedData) > 0) {
                Log::info('Sample data: ' . json_encode(array_slice($transformedData, 0, 2)));
            }

            return Inertia::render('dashboard', [
                'chartData' => $transformedData,
            ]);
        } catch (\Exception $e) {
            Log::error('Dashboard Error: ' . $e->getMessage());
            Log::error('Stack trace: ' . $e->getTraceAsString());
            
            return Inertia::render('dashboard', [
                'chartData' => [],
                'error' => 'Failed to fetch dashboard data: ' . $e->getMessage(),
            ]);
        }
    }
}