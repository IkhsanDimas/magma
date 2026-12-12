<?php

/**
 * MAGMA API Configuration
 * 
 * Configuration for MAGMA Indonesia API integration
 * Following MAGMA API Hackathon 2026 Technical Guidelines
 * 
 * SECURITY NOTES:
 * - Never commit actual credentials
 * - Always use environment variables
 * - Store App ID and Secret Key in .env only
 */

return [

    /*
    |--------------------------------------------------------------------------
    | MAGMA API Base Configuration
    |--------------------------------------------------------------------------
    |
    | Base URL and authentication credentials for MAGMA API
    | These values MUST be stored in .env file
    |
    */

    'api' => [
        'base_url' => env('MAGMA_API_BASE_URL', 'https://vsi.esdm.go.id/data'),
        'app_id' => env('MAGMA_APP_ID'),
        'secret_key' => env('MAGMA_APP_SECRET'),
        
        // HTTP Client Configuration
        'timeout' => env('MAGMA_TIMEOUT', 10), // seconds
        'retry_times' => env('MAGMA_RETRY_TIMES', 3),
        'retry_delay' => env('MAGMA_RETRY_DELAY', 100), // milliseconds
        'connect_timeout' => env('MAGMA_CONNECT_TIMEOUT', 5), // seconds
    ],

    /*
    |--------------------------------------------------------------------------
    | Cache Configuration
    |--------------------------------------------------------------------------
    |
    | Cache TTL settings to respect rate limiting
    | Following competition rules:
    | - Login: Max 1 request per hour
    | - API: Max 60 requests per minute, 5000 per day
    |
    */

    'cache' => [
        // Token cache: 55 minutes (safe margin below 1 hour limit)
        'token_ttl' => env('MAGMA_TOKEN_CACHE_TTL', 3300), // 55 minutes in seconds
        
        // Data cache: 5 minutes (balance freshness vs rate limit)
        'data_ttl' => env('MAGMA_CACHE_TTL', 300), // 5 minutes in seconds
        
        // Backup cache: 24 hours (for fallback mechanism)
        'backup_ttl' => env('MAGMA_BACKUP_CACHE_TTL', 86400), // 24 hours in seconds
        
        // Cache key prefix
        'prefix' => 'magma_',
    ],

    /*
    |--------------------------------------------------------------------------
    | Rate Limiting
    |--------------------------------------------------------------------------
    |
    | Rate limit thresholds as specified in competition rules
    | MUST NOT EXCEED THESE LIMITS!
    |
    */

    'rate_limits' => [
        'login_per_hour' => 1,              // Max 1 login per hour
        'login_failed_per_hour' => 10,      // Max 10 failed login per hour
        'api_per_minute' => 60,             // Max 60 API calls per minute
        'api_per_day' => 5000,              // Max 5000 API calls per day
        'polling_min_interval' => 3,        // Min 3 seconds between requests
    ],

    /*
    |--------------------------------------------------------------------------
    | API Endpoints
    |--------------------------------------------------------------------------
    |
    | Available MAGMA API endpoints
    | Based on official API documentation
    |
    */

    'endpoints' => [
        // Authentication
        'login' => '/api/login/stakeholder',
        
        // Volcano Information
        'volcano_list' => '/api/v2/volcano/list',
        'volcano_status' => '/api/v2/volcano/list/status-date',
        'volcano_var' => '/api/v2/volcano/var',
        'volcano_var_detail' => '/api/v2/volcano/var/{code}',
        'volcano_var_notice' => '/api/v2/volcano/var/{code}/{noticenumber}',
        
        // Public Endpoints (no auth required)
        'geohazard_location' => '/api/public/geohazard/my-location',
        'geohazard_layers' => '/api/public/geohazard/map-layer/layers',
        
        // Additional endpoints (optional)
        'volcano_ven' => '/api/v2/volcano/ven/latest',
        'volcano_vona' => '/api/v2/volcano/vona/latest',
        'volcano_visual' => '/api/v2/volcano/visual',
        'volcano_helicorder' => '/api/v2/volcano/helicorder',
        'cap_feed' => '/api/public/cap/feed',
    ],

    /*
    |--------------------------------------------------------------------------
    | Fallback Mechanism Configuration
    |--------------------------------------------------------------------------
    |
    | Configuration for fallback mechanism (Team HADASAN USP)
    | Provides data reliability when MAGMA API is unavailable
    |
    */

    'fallback' => [
        // Enable fallback mechanism
        'enabled' => env('MAGMA_FALLBACK_ENABLED', true),
        
        // Fallback strategy order
        'strategy' => [
            'primary' => 'live',      // Live MAGMA API
            'secondary' => 'cache',   // Recent cache (< 24 hours)
            'tertiary' => 'historical', // Historical data
        ],
        
        // Max age for cache fallback (in hours)
        'cache_max_age' => env('MAGMA_FALLBACK_CACHE_MAX_AGE', 24),
        
        // Alert user when using fallback
        'show_alert' => env('MAGMA_FALLBACK_SHOW_ALERT', true),
    ],

    /*
    |--------------------------------------------------------------------------
    | Logging Configuration
    |--------------------------------------------------------------------------
    |
    | Log API usage for monitoring and debugging
    | NEVER log sensitive data (Secret Key, tokens)
    |
    */

    'logging' => [
        'enabled' => env('MAGMA_LOGGING_ENABLED', true),
        'channel' => env('MAGMA_LOG_CHANNEL', 'stack'),
        
        // Log successful requests
        'log_success' => env('MAGMA_LOG_SUCCESS', false),
        
        // Log failed requests (always recommended)
        'log_failures' => env('MAGMA_LOG_FAILURES', true),
        
        // Log rate limit warnings
        'log_rate_limit_warnings' => env('MAGMA_LOG_RATE_LIMIT', true),
    ],

    /*
    |--------------------------------------------------------------------------
    | Data Attribution (COMPETITION REQUIREMENT)
    |--------------------------------------------------------------------------
    |
    | Information for displaying proper attribution
    | REQUIRED by competition rules
    |
    */

    'attribution' => [
        'source' => 'MAGMA Indonesia, PVMBG',
        'official_url' => 'https://magma.esdm.go.id',
        'disclaimer' => 'Aplikasi ini BUKAN merupakan kanal peringatan resmi PVMBG',
    ],

];
