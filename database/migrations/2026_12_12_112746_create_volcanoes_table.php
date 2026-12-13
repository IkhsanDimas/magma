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
        Schema::create('volcanoes', function (Blueprint $table) {
            $table->id();
            $table->string('code', 10)->unique()->comment('Volcano code (e.g., MER, SEM)');
            $table->string('name')->comment('Volcano name');
            $table->string('province')->nullable()->comment('Province location');
            $table->string('regency')->nullable()->comment('Regency location');
            $table->decimal('latitude', 10, 7)->nullable()->comment('Latitude coordinate');
            $table->decimal('longitude', 10, 7)->nullable()->comment('Longitude coordinate');
            $table->integer('elevation_m')->nullable()->comment('Elevation in meters');
            $table->integer('current_level')->default(1)->comment('Current activity level (1-4)');
            $table->string('level_name')->nullable()->comment('Level name (Normal/Waspada/Siaga/Awas)');
            $table->timestamp('level_since')->nullable()->comment('Level active since');
            $table->text('latest_summary')->nullable()->comment('Latest activity summary');
            $table->string('pos_pga_name')->nullable()->comment('Observation post name');
            $table->string('pos_pga_contact')->nullable()->comment('Observation post contact');
            $table->decimal('pos_pga_latitude', 10, 7)->nullable()->comment('PGA latitude');
            $table->decimal('pos_pga_longitude', 10, 7)->nullable()->comment('PGA longitude');
            $table->json('metadata')->nullable()->comment('Additional metadata from API');
            $table->timestamps();
            $table->timestamp('last_synced_at')->nullable()->comment('Last sync from MAGMA API');
            
            // Indexes for performance
            $table->index('code');
            $table->index('current_level');
            $table->index(['latitude', 'longitude']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('volcanoes');
    }
};
