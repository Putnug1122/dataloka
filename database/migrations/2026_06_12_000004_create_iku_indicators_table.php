<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('iku_indicators', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('objective_id');
            $table->string('name');
            $table->string('unit')->nullable();
            $table->integer('display_order')->default(0);
            $table->timestamps();

            $table->foreign('objective_id')->references('id')->on('iku_objectives')->cascadeOnDelete();
            $table->index(['objective_id', 'display_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('iku_indicators');
    }
};
