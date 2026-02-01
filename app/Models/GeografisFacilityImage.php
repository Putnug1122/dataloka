<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

class GeografisFacilityImage extends Model
{
    protected $fillable = ['geografis_facility_id', 'path', 'sort_order', 'caption'];

    protected $casts = [
        'sort_order' => 'integer',
    ];

    public function facility(): BelongsTo
    {
        return $this->belongsTo(GeografisFacility::class, 'geografis_facility_id');
    }

    public static function storeUpload(GeografisFacility $facility, UploadedFile $file, int $order = 0, ?string $caption = null): self
    {
        $dir = 'geografis-facilities/' . $facility->id;
        $path = $file->store($dir, 'public');
        return $facility->images()->create([
            'path' => $path,
            'sort_order' => $order,
            'caption' => $caption,
        ]);
    }

    public function deleteAndRemoveFile(): bool
    {
        Storage::disk('public')->delete($this->path);
        return $this->delete();
    }
}
