<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('iku_indicator_values', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('indicator_id');
            $table->unsignedSmallInteger('year');
            $table->enum('type', ['realization', 'target']);
            $table->decimal('value', 20, 6);
            $table->timestamps();

            $table->foreign('indicator_id')->references('id')->on('iku_indicators')->cascadeOnDelete();
            $table->unique(['indicator_id', 'year', 'type']);
            $table->index(['indicator_id', 'year']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('iku_indicator_values');
    }
};
