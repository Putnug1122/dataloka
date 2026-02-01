<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class GeografisFacility extends Model
{
    protected $fillable = [
        'layer_slug',
        'name',
        'lat',
        'lng',
        'properties',
        'is_active',
    ];

    protected $casts = [
        'lat' => 'decimal:7',
        'lng' => 'decimal:7',
        'properties' => 'array',
        'is_active' => 'boolean',
    ];

    public const LAYERS = ['schools', 'faskes', 'destinations'];

    public function images(): HasMany
    {
        return $this->hasMany(GeografisFacilityImage::class)->orderBy('sort_order');
    }

    public function toGeoJsonFeature(): array
    {
        $props = array_merge(
            ['nama' => $this->name],
            $this->properties ?? []
        );
        $images = $this->images->map(fn ($img) => asset('storage/' . $img->path))->values()->all();
        if (!empty($images)) {
            $props['images'] = $images;
        }
        return [
            'type' => 'Feature',
            'geometry' => [
                'type' => 'Point',
                'coordinates' => [(float) $this->lng, (float) $this->lat],
            ],
            'properties' => $props,
        ];
    }
}
