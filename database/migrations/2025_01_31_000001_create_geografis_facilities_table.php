<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('geografis_facilities', function (Blueprint $table) {
            $table->id();
            $table->string('layer_slug', 64)->index(); // schools, faskes, destinations
            $table->string('name');
            $table->decimal('lat', 10, 7);
            $table->decimal('lng', 11, 7);
            $table->json('properties')->nullable(); // layer-specific fields (tipe, alamat, npsn, etc.)
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('geografis_facilities');
    }
};
