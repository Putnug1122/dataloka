<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class DataIndicator extends Model
{
    use HasFactory, HasUuids;

    public $incrementing = false;
    protected $keyType = 'string';
    
    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'unit',
        'data_type',
        'display_order',
        'is_active',
        'metadata',
        'created_by',
    ];

    protected $casts = [
        'display_order' => 'integer',
        'is_active' => 'boolean',
        'metadata' => 'array',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(DataCategory::class, 'category_id');
    }

    public function values(): HasMany
    {
        return $this->hasMany(DataValue::class, 'indicator_id');
    }

}
