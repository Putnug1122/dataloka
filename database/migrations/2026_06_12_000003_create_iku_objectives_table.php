<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('iku_objectives', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('mission_id');
            $table->string('number');
            $table->string('title');
            $table->text('description')->nullable();
            $table->integer('display_order')->default(0);
            $table->timestamps();

            $table->foreign('mission_id')->references('id')->on('iku_missions')->cascadeOnDelete();
            $table->index(['mission_id', 'display_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('iku_objectives');
    }
};
