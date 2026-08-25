<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class IkuMission extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'iku_missions';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'vision_id',
        'number',
        'title',
        'description',
        'display_order',
        'is_active',
    ];

    protected $casts = [
        'display_order' => 'integer',
        'is_active' => 'boolean',
    ];

    public function vision(): BelongsTo
    {
        return $this->belongsTo(IkuVision::class, 'vision_id');
    }

    public function objectives(): HasMany
    {
        return $this->hasMany(IkuObjective::class, 'mission_id')->orderBy('display_order');
    }
}
