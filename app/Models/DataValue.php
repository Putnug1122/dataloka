<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DataValue extends Model
{
    use HasFactory, HasUuids;

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'indicator_id',
        'year',
        'value',
        'metadata',
        'created_by',
    ];

    protected $casts = [
        'year' => 'integer',
        'value' => 'decimal:6',
        'metadata' => 'array',
    ];

    public function indicator(): BelongsTo
    {
        return $this->belongsTo(DataIndicator::class, 'indicator_id');
    }

}
