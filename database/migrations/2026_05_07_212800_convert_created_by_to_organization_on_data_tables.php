<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('data_categories', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropColumn('created_by');
        });
        Schema::table('data_categories', function (Blueprint $table) {
            $table->string('created_by')->nullable()->after('id');
        });

        Schema::table('data_indicators', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropColumn('created_by');
        });
        Schema::table('data_indicators', function (Blueprint $table) {
            $table->string('created_by')->nullable()->after('id');
        });

        Schema::table('data_values', function (Blueprint $table) {
            $table->dropForeign(['created_by']);
            $table->dropColumn('created_by');
        });
        Schema::table('data_values', function (Blueprint $table) {
            $table->string('created_by')->nullable()->after('id');
        });

        DB::table('data_categories')->update(['created_by' => 'bps']);
        DB::table('data_indicators')->update(['created_by' => 'bps']);
        DB::table('data_values')->update(['created_by' => 'bps']);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('data_categories', function (Blueprint $table) {
            $table->dropColumn('created_by');
        });
        Schema::table('data_categories', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('id')->constrained('users')->nullOnDelete();
        });

        Schema::table('data_indicators', function (Blueprint $table) {
            $table->dropColumn('created_by');
        });
        Schema::table('data_indicators', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('id')->constrained('users')->nullOnDelete();
        });

        Schema::table('data_values', function (Blueprint $table) {
            $table->dropColumn('created_by');
        });
        Schema::table('data_values', function (Blueprint $table) {
            $table->foreignId('created_by')->nullable()->after('id')->constrained('users')->nullOnDelete();
        });
    }
};
