<?php

namespace App\Http\Controllers;

use App\Models\DataIndicator;
use App\Models\DataValue;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            // Get all active indicators and key them by ID for faster lookup
            $indicators = DataIndicator::where('is_active', true)
                ->orderBy('display_order')
                ->get()
                ->keyBy('id');

            // Get all data values with their indicators (eager loading)
            $values = DataValue::with('indicator')
                ->whereHas('indicator', function ($query) {
                    $query->where('is_active', true);
                })
                ->orderBy('year')
                ->get();

            // Group data by year
            $dataByYear = [];

            foreach ($values as $value) {
                // Skip if indicator is not loaded or not active
                if (!$value->indicator) {
                    continue;
                }

                $year = $value->year;
                $numericValue = (float) $value->value;

                if (!isset($dataByYear[$year])) {
                    $dataByYear[$year] = ['year' => $year];
                }

                // Map indicator slug to chart data property
                $slug = $value->indicator->slug;
                $dataByYear[$year][$slug] = $numericValue;
            }

            // Convert to array and sort by year
            $transformedData = array_values($dataByYear);
            usort($transformedData, fn($a, $b) => $a['year'] <=> $b['year']);


            return Inertia::render('dashboard', [
                'chartData' => $transformedData,
            ]);
        } catch (\Exception $e) {
            \Log::error('Error fetching dashboard data: ' . $e->getMessage());
            return Inertia::render('dashboard', [
                'chartData' => [],
                'error' => 'Failed to fetch dashboard data',
            ]);
        }
    }
}
