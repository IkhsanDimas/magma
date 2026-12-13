<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * ActivityReport Model
 * 
 * Represents Volcanic Activity Report (VAR) from MAGMA Indonesia
 * Data stored AS-IS from API (compliance with competition rules)
 * 
 * @property string $volcano_code Volcano code reference
 * @property string $notice_number VAR notice number
 * @property \DateTime $report_date Report observation date
 * @property int $status_level Activity level at report time
 */
class ActivityReport extends Model
{
    /**
     * The table associated with the model.
     */
    protected $table = 'activity_reports';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'volcano_code',
        'notice_number',
        'report_date',
        'status_level',
        'visual_description',
        'climate_description',
        'seismic_description',
        'recommendation',
        'photo_url',
        'source_url',
        'raw_data',
    ];

    /**
     * The attributes that should be cast.
     */
    protected $casts = [
        'report_date' => 'datetime',
        'status_level' => 'integer',
        'raw_data' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the volcano this report belongs to
     */
    public function volcano(): BelongsTo
    {
        return $this->belongsTo(Volcano::class, 'volcano_code', 'code');
    }

    /**
     * Scope: Latest reports first
     */
    public function scopeLatest($query)
    {
        return $query->orderBy('report_date', 'desc');
    }

    /**
     * Scope: Filter by volcano code
     */
    public function scopeForVolcano($query, string $code)
    {
        return $query->where('volcano_code', $code);
    }

    /**
     * Scope: Critical reports (level >= 3)
     */
    public function scopeCritical($query)
    {
        return $query->where('status_level', '>=', 3);
    }

    /**
     * Get level name from status level
     */
    public function getLevelNameAttribute(): string
    {
        return match($this->status_level) {
            1 => 'Normal',
            2 => 'Waspada',
            3 => 'Siaga',
            4 => 'Awas',
            default => 'Unknown',
        };
    }

    /**
     * Check if report is recent (< 7 days)
     */
    public function isRecent(): bool
    {
        return $this->report_date && 
               $this->report_date->diffInDays(now()) < 7;
    }
}
