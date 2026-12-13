<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('sync_logs', function (Blueprint $table) {
            $table->id();
            $table->string('endpoint')->comment('MAGMA API endpoint');
            $table->string('status')->comment('success, failed, rate_limited');
            $table->integer('records_fetched')->default(0)->comment('Number of records fetched');
            $table->integer('records_updated')->default(0)->comment('Number of records updated');
            $table->text('error_message')->nullable()->comment('Error message if failed');
            $table->integer('response_time_ms')->nullable()->comment('API response time in ms');
            $table->string('data_source')->default('live')->comment('live, cache, historical');
            $table->timestamps();
            
            // Indexes
            $table->index('endpoint');
            $table->index('status');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sync_logs');
    }
};
