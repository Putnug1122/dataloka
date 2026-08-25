<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('iku_missions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('vision_id');
            $table->string('number');
            $table->string('title');
            $table->text('description');
            $table->integer('display_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->foreign('vision_id')->references('id')->on('iku_visions')->cascadeOnDelete();
            $table->index(['vision_id', 'display_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('iku_missions');
    }
};
