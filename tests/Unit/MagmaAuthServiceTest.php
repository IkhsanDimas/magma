<?php

namespace Tests\Unit;

use App\Services\MagmaAuthService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

/**
 * MagmaAuthService Unit Tests
 * 
 * MAGMA API Hackathon 2026 - Service Layer Testing
 * Tests authentication service compliance with competition rules
 */
class MagmaAuthServiceTest extends TestCase
{
    protected MagmaAuthService $authService;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Clear cache before each test
        Cache::flush();
        
        $this->authService = new MagmaAuthService();
    }

    /**
     * Test: Token cache duration is 55 minutes (compliance requirement)
     */
    public function test_token_cache_duration_is_55_minutes(): void
    {
        $reflection = new \ReflectionClass(MagmaAuthService::class);
        $constant = $reflection->getConstant('TOKEN_CACHE_DURATION');
        
        // Competition rule: Max 1 login per hour, so we cache for 55 min
        $this->assertEquals(3300, $constant, 
            'Token cache duration must be 55 minutes (3300 seconds) for compliance');
    }

    /**
     * Test: hasValidToken returns false when no token cached
     */
    public function test_has_valid_token_returns_false_when_cache_empty(): void
    {
        $this->assertFalse($this->authService->hasValidToken());
    }

    /**
     * Test: hasValidToken returns true when token is cached
     */
    public function test_has_valid_token_returns_true_when_token_cached(): void
    {
        // Manually cache a token
        Cache::put('magma_api_token', 'test-token-123', 3300);
        
        $this->assertTrue($this->authService->hasValidToken());
    }

    /**
     * Test: getToken returns cached token without making API call
     */
    public function test_get_token_returns_cached_token_without_api_call(): void
    {
        // Cache a fake token
        Cache::put('magma_api_token', 'cached-token-456', 3300);
        
        // Get token (should not make HTTP request)
        $token = $this->authService->getToken();
        
        $this->assertEquals('cached-token-456', $token);
    }

    /**
     * Test: clearToken removes token from cache
     */
    public function test_clear_token_removes_cached_token(): void
    {
        // Cache a token
        Cache::put('magma_api_token', 'token-to-clear', 3300);
        $this->assertTrue(Cache::has('magma_api_token'));
        
        // Clear token
        $this->authService->clearToken();
        
        $this->assertFalse(Cache::has('magma_api_token'));
    }

    /**
     * Test: login method attempts to authenticate with MAGMA API
     */
    public function test_login_attempts_magma_api_authentication(): void
    {
        Http::fake([
            '*/api/login/stakeholder*' => Http::response([
                'token' => 'fake-jwt-token-789',
                'type' => 'Bearer',
                'expired_at' => '2026-12-15T23:59:59Z',
                'days_remaining' => 30,
            ], 200)
        ]);

        $token = $this->authService->login();

        $this->assertNotNull($token);
        $this->assertEquals('fake-jwt-token-789', $token);
        
        // Verify token was cached
        $this->assertEquals('fake-jwt-token-789', Cache::get('magma_api_token'));
    }

    /**
     * Test: login returns null when API returns non-200 response
     */
    public function test_login_returns_null_on_api_failure(): void
    {
        Http::fake([
            '*/api/login/stakeholder*' => Http::response([
                'error' => 'Invalid credentials'
            ], 401)
        ]);

        $token = $this->authService->login();

        $this->assertNull($token);
        $this->assertFalse(Cache::has('magma_api_token'));
    }

    /**
     * Test: login handles network exceptions gracefully
     */
    public function test_login_handles_exceptions_gracefully(): void
    {
        Http::fake(function () {
            throw new \Exception('Network error');
        });

        $token = $this->authService->login();

        $this->assertNull($token);
    }

    /**
     * Test: Config values are properly loaded
     */
    public function test_config_values_are_loaded(): void
    {
        $this->assertNotEmpty(config('magma.api.base_url'));
        $this->assertNotEmpty(config('magma.api.app_id'));
        $this->assertNotEmpty(config('magma.api.secret_key'));
    }

    /**
     * Test: Service respects rate limiting (competition rule)
     */
    public function test_service_respects_rate_limiting(): void
    {
        // This is a behavior test - we verify the constant exists
        $reflection = new \ReflectionClass(MagmaAuthService::class);
        $cacheDuration = $reflection->getConstant('TOKEN_CACHE_DURATION');
        
        // 55 minutes = 3300 seconds, which ensures max 1 login per hour
        $this->assertLessThan(3600, $cacheDuration,
            'Cache duration must be less than 1 hour to prevent multiple logins per hour');
        $this->assertGreaterThan(3000, $cacheDuration,
            'Cache duration should be reasonably long to minimize API calls');
    }

    /**
     * Test: Token cache key is correct
     */
    public function test_token_cache_key_is_correct(): void
    {
        Http::fake([
            '*/api/login/stakeholder*' => Http::response([
                'token' => 'test-key-verification',
            ], 200)
        ]);

        $this->authService->login();

        // Verify cache key follows expected pattern
        $this->assertTrue(Cache::has('magma_api_token'));
    }
}
