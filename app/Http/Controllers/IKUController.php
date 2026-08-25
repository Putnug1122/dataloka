<?php

namespace App\Http\Controllers;

use App\Models\IkuIndicator;
use App\Models\IkuIndicatorValue;
use App\Models\IkuVision;
use Inertia\Inertia;

class IKUController extends Controller
{
    public function index()
    {
        $vision = IkuVision::with([
            'missions.objectives.indicators.values',
        ])->where('is_active', true)->first();

        $payload = $vision
            ? [
                'vision' => $vision->description,
                'missions' => $vision->missions->map(fn ($m) => [
                    'id' => $m->id,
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
            ]
            : [
                'vision' => '',
                'missions' => [],
            ];

        return Inertia::render('iku', $payload);
    }

    private function shapeIndicator(IkuIndicator $indicator): array
    {
        $targetValues = [];
        $targetYears = [];
        $realizationValues = [];
        $realizationYears = [];

        foreach ($indicator->values as $v) {
            /** @var IkuIndicatorValue $v */
            if ($v->type === IkuIndicatorValue::TYPE_TARGET) {
                $targetValues[] = (float) $v->value;
                $targetYears[] = (int) $v->year;
            } else {
                $realizationValues[] = (float) $v->value;
                $realizationYears[] = (int) $v->year;
            }
        }

        return [
            'id' => $indicator->id,
            'name' => $indicator->name,
            'unit' => $indicator->unit,
            'realizationValues' => $realizationValues,
            'targetValues' => $targetValues,
            'realizationYears' => $realizationYears,
            'targetYears' => $targetYears,
        ];
    }
}
