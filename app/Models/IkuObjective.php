<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class IkuObjective extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'iku_objectives';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'mission_id',
        'number',
        'title',
        'description',
        'display_order',
    ];

    protected $casts = [
        'display_order' => 'integer',
    ];

    public function mission(): BelongsTo
    {
        return $this->belongsTo(IkuMission::class, 'mission_id');
    }

    public function indicators(): HasMany
    {
        return $this->hasMany(IkuIndicator::class, 'objective_id')->orderBy('display_order');
    }
}
