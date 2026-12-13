<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Volcano Model
 * 
 * Represents volcano data from MAGMA Indonesia API
 * Data stored AS-IS from API (no modification to comply with competition rules)
 * 
 * @property string $code Volcano code (e.g., MER, SEM)
 * @property string $name Volcano name
 * @property int $current_level Activity level (1-4)
 * @property string $level_name Level name (Normal/Waspada/Siaga/Awas)
 */
class Volcano extends Model
{
    /**
     * The table associated with the model.
     */
    protected $table = 'volcanoes';

    /**
     * The primary key for the model.
     */
    protected $primaryKey = 'id';

    /**
     * The attributes that are mass assignable.
     * 
     * SECURITY: Using $fillable instead of $guarded for explicit control
     */
    protected $fillable = [
        'code',
        'name',
        'province',
        'regency',
        'latitude',
        'longitude',
        'elevation_m',
        'current_level',
        'level_name',
        'level_since',
        'latest_summary',
        'pos_pga_name',
        'pos_pga_contact',
        'pos_pga_latitude',
        'pos_pga_longitude',
        'metadata',
        'last_synced_at',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'pos_pga_latitude' => 'decimal:7',
        'pos_pga_longitude' => 'decimal:7',
        'elevation_m' => 'integer',
        'current_level' => 'integer',
        'level_since' => 'datetime',
        'metadata' => 'array',
        'last_synced_at' => 'datetime',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get activity reports for this volcano
     */
    public function activityReports(): HasMany
    {
        return $this->hasMany(ActivityReport::class, 'volcano_code', 'code')
                    ->orderBy('report_date', 'desc');
    }

    /**
     * Get latest activity report
     */
    public function latestReport()
    {
        return $this->hasOne(ActivityReport::class, 'volcano_code', 'code')
                    ->latestOfMany('report_date');
    }

    /**
     * Scope: Filter by activity level
     */
    public function scopeByLevel($query, int $level)
    {
        return $query->where('current_level', $level);
    }

    /**
     * Scope: Active volcanoes (level > 1)
     */
    public function scopeActive($query)
    {
        return $query->where('current_level', '>', 1);
    }

    /**
     * Scope: Critical volcanoes (level >= 3)
     */
    public function scopeCritical($query)
    {
        return $query->where('current_level', '>=', 3);
    }

    /**
     * Calculate distance to a point (in kilometers)
     * Using Haversine formula
     */
    public function distanceTo(float $lat, float $lng): ?float
    {
        if (!$this->latitude || !$this->longitude) {
            return null;
        }

        $earthRadius = 6371; // km

        $latFrom = deg2rad($this->latitude);
        $lonFrom = deg2rad($this->longitude);
        $latTo = deg2rad($lat);
        $lonTo = deg2rad($lng);

        $latDelta = $latTo - $latFrom;
        $lonDelta = $lonTo - $lonFrom;

        $angle = 2 * asin(sqrt(pow(sin($latDelta / 2), 2) +
            cos($latFrom) * cos($latTo) * pow(sin($lonDelta / 2), 2)));

        return round($angle * $earthRadius, 2);
    }

    /**
     * Get color code for current level
     */
    public function getLevelColorAttribute(): string
    {
        return match($this->current_level) {
            1 => '#3F6212', // Green (Normal)
            2 => '#CA8A04', // Yellow (Waspada)
            3 => '#EA580C', // Orange (Siaga)
            4 => '#DC2626', // Red (Awas)
            default => '#6B7280', // Gray (Unknown)
        };
    }

    /**
     * Check if volcano data is fresh (< 24 hours)
     */
    public function isFresh(): bool
    {
        return $this->last_synced_at && 
               $this->last_synced_at->diffInHours(now()) < 24;
    }
}
