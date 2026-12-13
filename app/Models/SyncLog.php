<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SyncLog extends Model
{
    protected $fillable = [
        'endpoint',
        'status',
        'records_fetched',
        'records_updated',
        'error_message',
        'response_time_ms',
        'data_source',
    ];

    protected $casts = [
        'records_fetched' => 'integer',
        'records_updated' => 'integer',
        'response_time_ms' => 'integer',
    ];

    /**
     * Scope: get successful syncs only
     */
    public function scopeSuccessful($query)
    {
        return $query->where('status', 'success');
    }

    /**
     * Scope: get failed syncs only
     */
    public function scopeFailed($query)
    {
        return $query->where('status', 'failed');
    }

    /**
     * Scope: get recent sync logs (last 24 hours)
     */
    public function scopeRecent($query)
    {
        return $query->where('created_at', '>=', now()->subDay());
    }

    /**
     * Scope: get logs for specific endpoint
     */
    public function scopeForEndpoint($query, string $endpoint)
    {
        return $query->where('endpoint', $endpoint);
    }

    /**
     * Check if sync was successful
     */
    public function isSuccessful(): bool
    {
        return $this->status === 'success';
    }

    /**
     * Get formatted response time in ms
     */
    public function getFormattedResponseTimeAttribute(): string
    {
        return $this->response_time_ms . 'ms';
    }

    /**
     * Get human readable status
     */
    public function getStatusLabelAttribute(): string
    {
        return match($this->status) {
            'success' => 'Berhasil',
            'failed' => 'Gagal',
            'timeout' => 'Timeout',
            default => 'Tidak Diketahui',
        };
    }
}
