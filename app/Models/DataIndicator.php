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

    public const APPROVAL_APPROVED = 'approved';

    public const APPROVAL_PENDING = 'pending';

    public const APPROVAL_REJECTED = 'rejected';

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
        'approval_status',
        'pending_changes',
        'submitted_by',
        'reviewed_by',
        'reviewed_at',
        'rejection_reason',
    ];

    protected $casts = [
        'display_order' => 'integer',
        'is_active' => 'boolean',
        'metadata' => 'array',
        'pending_changes' => 'array',
        'reviewed_at' => 'datetime',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(DataCategory::class, 'category_id');
    }

    public function values(): HasMany
    {
        return $this->hasMany(DataValue::class, 'indicator_id');
    }

    public function submitter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'submitted_by');
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function scopeApprovedForPublic($query)
    {
        return $query->where('approval_status', self::APPROVAL_APPROVED);
    }
}
