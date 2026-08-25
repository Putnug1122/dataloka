<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class IkuIndicator extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'iku_indicators';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'objective_id',
        'name',
        'unit',
        'display_order',
    ];

    protected $casts = [
        'display_order' => 'integer',
    ];

    public function objective(): BelongsTo
    {
        return $this->belongsTo(IkuObjective::class, 'objective_id');
    }

    public function values(): HasMany
    {
        return $this->hasMany(IkuIndicatorValue::class, 'indicator_id');
    }
}
