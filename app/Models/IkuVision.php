<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class IkuVision extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'iku_visions';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'name',
        'description',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function missions(): HasMany
    {
        return $this->hasMany(IkuMission::class, 'vision_id')->orderBy('display_order');
    }
}
