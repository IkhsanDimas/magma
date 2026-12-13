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
        Schema::create('activity_reports', function (Blueprint $table) {
            $table->id();
            $table->string('volcano_code', 10)->comment('Volcano code reference');
            $table->string('notice_number')->nullable()->comment('VAR notice number');
            $table->timestamp('report_date')->comment('Report observation date');
            $table->integer('status_level')->comment('Activity level at report time');
            $table->text('visual_description')->nullable()->comment('Visual observation');
            $table->text('climate_description')->nullable()->comment('Climate conditions');
            $table->text('seismic_description')->nullable()->comment('Seismic activity');
            $table->text('recommendation')->nullable()->comment('Official recommendation');
            $table->string('photo_url')->nullable()->comment('Photo URL if available');
            $table->string('source_url')->nullable()->comment('Original MAGMA API URL');
            $table->json('raw_data')->nullable()->comment('Complete API response');
            $table->timestamps();
            
            // Foreign key
            $table->foreign('volcano_code')
                  ->references('code')
                  ->on('volcanoes')
                  ->onDelete('cascade');
            
            // Indexes
            $table->index('volcano_code');
            $table->index('report_date');
            $table->index('status_level');
            $table->unique(['volcano_code', 'notice_number']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_reports');
    }
};
