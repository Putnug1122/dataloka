<?php

namespace App\Http\Controllers;

use App\Models\IkuIndicator;
use App\Models\IkuIndicatorValue;
use App\Models\IkuMission;
use App\Models\IkuVision;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class IkuManagementController extends Controller
{
    public function index()
    {
        return Inertia::render('super-admin/iku');
    }

    public function data()
    {
        $vision = IkuVision::with([
            'missions.objectives.indicators.values',
        ])->where('is_active', true)->first();

        $years = $this->collectYears($vision);

        $payload = $vision
            ? [
                'vision' => [
                    'id' => $vision->id,
                    'name' => $vision->name,
                    'description' => $vision->description,
                ],
                'missions' => $vision->missions->map(fn (IkuMission $m) => [
                    'id' => $m->id,
                    'number' => $m->number,
                    'title' => $m->title,
                    'description' => $m->description,
                    'objectives' => $m->objectives->map(fn ($o) => [
                        'id' => $o->id,
                        'number' => $o->number,
                        'title' => $o->title,
                        'description' => $o->description,
                        'indicators' => $o->indicators->map(fn (IkuIndicator $i) => $this->shapeIndicator($i))->values(),
                    ])->values(),
                ])->values(),
                'years' => $years,
            ]
            : [
                'vision' => null,
                'missions' => [],
                'years' => [],
            ];

        return response()->json($payload);
    }

    public function updateValues(Request $request)
    {
        $validated = $request->validate([
            'values' => 'required|array|min:1',
            'values.*.indicator_id' => 'required|uuid|exists:iku_indicators,id',
            'values.*.year' => 'required|integer|min:2000|max:2100',
            'values.*.type' => 'required|in:realization,target',
            'values.*.value' => 'required|numeric',
        ]);

        DB::transaction(function () use ($validated) {
            foreach ($validated['values'] as $row) {
                IkuIndicatorValue::updateOrCreate(
                    [
                        'indicator_id' => $row['indicator_id'],
                        'year' => $row['year'],
                        'type' => $row['type'],
                    ],
                    ['value' => $row['value']]
                );
            }
        });

        return response()->json(['message' => 'IKU values updated successfully.']);
    }

    private function shapeIndicator(IkuIndicator $indicator): array
    {
        $values = $indicator->values;

        return [
            'id' => $indicator->id,
            'name' => $indicator->name,
            'unit' => $indicator->unit,
            'values' => $values->map(fn (IkuIndicatorValue $v) => [
                'id' => $v->id,
                'year' => (int) $v->year,
                'type' => $v->type,
                'value' => (float) $v->value,
            ])->values(),
        ];
    }

    private function collectYears(?IkuVision $vision): array
    {
        if (! $vision) {
            return [];
        }

        return $vision->missions
            ->flatMap(fn ($m) => $m->objectives)
            ->flatMap(fn ($o) => $o->indicators)
            ->flatMap(fn (IkuIndicator $i) => $i->values->pluck('year'))
            ->map(fn ($y) => (int) $y)
            ->unique()
            ->sort()
            ->values()
            ->all();
    }
}
