<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class IkuIndicatorValue extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'iku_indicator_values';

    public const TYPE_TARGET = 'target';
    public const TYPE_REALIZATION = 'realization';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'indicator_id',
        'year',
        'type',
        'value',
    ];

    protected $casts = [
        'year' => 'integer',
        'value' => 'decimal:6',
    ];

    public function indicator(): BelongsTo
    {
        return $this->belongsTo(IkuIndicator::class, 'indicator_id');
    }
}
