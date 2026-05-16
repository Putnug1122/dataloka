<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['data_categories', 'data_indicators', 'data_values'] as $tableName) {
            Schema::table($tableName, function (Blueprint $table) {
                $table->string('approval_status', 32)->default('approved')->after('created_by');
                $table->json('pending_changes')->nullable()->after('approval_status');
                $table->foreignId('submitted_by')->nullable()->after('pending_changes')->constrained('users')->nullOnDelete();
                $table->foreignId('reviewed_by')->nullable()->after('submitted_by')->constrained('users')->nullOnDelete();
                $table->timestamp('reviewed_at')->nullable()->after('reviewed_by');
                $table->text('rejection_reason')->nullable()->after('reviewed_at');
            });
        }
    }

    public function down(): void
    {
        foreach (['data_categories', 'data_indicators', 'data_values'] as $tableName) {
            Schema::table($tableName, function (Blueprint $table) {
                $table->dropForeign(['submitted_by']);
                $table->dropForeign(['reviewed_by']);
                $table->dropColumn([
                    'approval_status',
                    'pending_changes',
                    'submitted_by',
                    'reviewed_by',
                    'reviewed_at',
                    'rejection_reason',
                ]);
            });
        }
    }
};
