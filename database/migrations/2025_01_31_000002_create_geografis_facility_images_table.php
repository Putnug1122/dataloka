<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('geografis_facility_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('geografis_facility_id')->constrained('geografis_facilities')->cascadeOnDelete();
            $table->string('path'); // relative path under storage/app/public/geografis-facilities/
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->string('caption')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('geografis_facility_images');
    }
};
