/**
 * Siaga MAGMA - Laravel API Integration
 * MAGMA API Hackathon 2026
 * 
 * Integrates frontend with Laravel backend API endpoints
 * Implements 3-tier fallback mechanism visibility
 */

(function () {
    'use strict';

    // API Configuration
    const API_BASE_URL = '/api';
    const CACHE_KEY = 'siaga_magma_api_cache';
    const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

    // State
    const apiState = {
        volcanoes: [],
        currentVolcano: null,
        isLoading: false,
        lastFetch: null,
        usingFallback: false,
    };

    /**
     * Fetch all volcanoes from API
     */
    async function fetchVolcanoes() {
        try {
            apiState.isLoading = true;
            showLoadingState();

            const response = await fetch(`${API_BASE_URL}/volcanoes`);
            const data = await response.json();

            if (data.success) {
                apiState.volcanoes = data.data;
                apiState.lastFetch = new Date();
                apiState.usingFallback = checkIfUsingFallback(data.data);

                // Cache for offline fallback
                localStorage.setItem(CACHE_KEY, JSON.stringify({
                    data: data.data,
                    timestamp: new Date().toISOString(),
                }));

                // Show fallback warning if using cached data
                if (apiState.usingFallback) {
                    showFallbackWarning(true);
                } else {
                    showFallbackWarning(false);
                }

                updateLastSyncTimestamp(data.timestamp);
                return data.data;
            } else {
                throw new Error(data.message || 'Failed to fetch volcanoes');
            }
        } catch (error) {
            console.error('API Error:', error);

            // Fallback to localStorage cache
            const cached = getFromCache();
            if (cached) {
                apiState.volcanoes = cached.data;
                apiState.usingFallback = true;
                showFallbackWarning(true, cached.timestamp);
                return cached.data;
            }

            showError('Gagal memuat data gunungapi. Silakan coba lagi.');
            return [];
        } finally {
            apiState.isLoading = false;
            hideLoadingState();
        }
    }

    /**
     * Fetch single volcano by code
     */
    async function fetchVolcano(code) {
        try {
            const response = await fetch(`${API_BASE_URL}/volcanoes/${code}`);
            const data = await response.json();

            if (data.success) {
                apiState.currentVolcano = data.data;
                return data.data;
            } else {
                throw new Error(data.message || 'Volcano not found');
            }
        } catch (error) {
            console.error('API Error:', error);
            showError(`Gagal memuat data ${code}`);
            return null;
        }
    }

    /**
     * Fetch volcano activity reports
     */
    async function fetchVolcanoReports(code) {
        try {
            const response = await fetch(`${API_BASE_URL}/volcanoes/${code}/reports`);
            const data = await response.json();

            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || 'Failed to fetch reports');
            }
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    }

    /**
     * Fetch critical volcanoes (level >= 3)
     */
    async function fetchCriticalVolcanoes() {
        try {
            const response = await fetch(`${API_BASE_URL}/volcanoes/critical`);
            const data = await response.json();

            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || 'Failed to fetch critical volcanoes');
            }
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    }

    /**
     * Fetch volcanoes by level
     */
    async function fetchVolcanoesByLevel(level) {
        try {
            const response = await fetch(`${API_BASE_URL}/volcanoes/level/${level}`);
            const data = await response.json();

            if (data.success) {
                return data.data;
            } else {
                throw new Error(data.message || 'Failed to fetch volcanoes by level');
            }
        } catch (error) {
            console.error('API Error:', error);
            return [];
        }
    }

    /**
     * Check if data is from fallback source
     */
    function checkIfUsingFallback(volcanoes) {
        if (!volcanoes || volcanoes.length === 0) return false;
        return volcanoes[0].source === 'historical_database';
    }

    /**
     * Show/hide fallback warning banner
     */
    function showFallbackWarning(show, timestamp = null) {
        const banner = document.getElementById('staleDataBanner');
        const timestampEl = document.getElementById('staleCachedTimestamp');

        if (banner) {
            if (show) {
                banner.classList.remove('hidden');
                if (timestamp) {
                    timestampEl.textContent = formatTimestamp(timestamp);
                }
            } else {
                banner.classList.add('hidden');
            }
        }
    }

    /**
     * Update last sync timestamp in footer
     */
    function updateLastSyncTimestamp(timestamp) {
        const footerEl = document.getElementById('lastUpdateTimestamp');
        if (footerEl) {
            footerEl.textContent = formatTimestamp(timestamp);
        }

        const footerSyncEl = document.getElementById('footerLastSync');
        if (footerSyncEl) {
            footerSyncEl.textContent = formatRelativeTime(new Date(timestamp));
        }
    }

    /**
     * Get cached data from localStorage
     */
    function getFromCache() {
        try {
            const cached = localStorage.getItem(CACHE_KEY);
            if (!cached) return null;

            const parsed = JSON.parse(cached);
            const age = Date.now() - new Date(parsed.timestamp).getTime();

            // Return cache if less than 24 hours old
            if (age < 24 * 60 * 60 * 1000) {
                return parsed;
            }

            return null;
        } catch (error) {
            console.error('Cache error:', error);
            return null;
        }
    }

    /**
     * Format timestamp for display
     */
    function formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Jakarta',
        };
        return date.toLocaleString('id-ID', options) + ' WIB';
    }

    /**
     * Format relative time (e.g., "5 menit yang lalu")
     */
    function formatRelativeTime(date) {
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Baru saja';
        if (diffMins < 60) return `${diffMins} menit yang lalu`;

        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours} jam yang lalu`;

        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays} hari yang lalu`;
    }

    /**
     * Show loading state
     */
    function showLoadingState() {
        // Add loading indicator if needed
        console.log('Loading data from API...');
    }

    /**
     * Hide loading state
     */
    function hideLoadingState() {
        console.log('Loading complete');
    }

    /**
     * Show error message
     */
    function showError(message) {
        console.error('Error:', message);
        // You can add a toast/notification here
        alert(message);
    }

    /**
     * Initialize API integration
     */
    async function initializeAPI() {
        console.log('🚀 Siaga MAGMA API Integration initialized');
        console.log('📡 Fetching volcanoes from Laravel backend...');

        // Fetch initial data
        const volcanoes = await fetchVolcanoes();

        console.log(`✅ Loaded ${volcanoes.length} volcanoes`);
        console.log(`🔄 Using fallback: ${apiState.usingFallback ? 'YES (historical database)' : 'NO (live API)'}`);

        // Update UI with real data
        if (volcanoes.length > 0) {
            updateVolcanoDataInUI(volcanoes);
        }

        // Setup retry button
        const retryBtn = document.getElementById('retryFetchBtn');
        if (retryBtn) {
            retryBtn.addEventListener('click', async () => {
                console.log('🔄 Retrying fetch...');
                await fetchVolcanoes();
            });
        }

        // Auto-refresh every 5 minutes (300 seconds - compliant with rate limit)
        // Note: 5 minutes > 3 seconds minimum interval required by MAGMA API
        setInterval(async () => {
            console.log('🔄 Auto-refresh: Fetching latest data...');
            await fetchVolcanoes();
        }, CACHE_DURATION); // CACHE_DURATION = 5 * 60 * 1000 = 300,000ms (5 minutes)
    }

    /**
     * Update UI with volcano data
     */
    function updateVolcanoDataInUI(volcanoes) {
        // This function should integrate with existing app.js
        // For now, just log and make data available globally
        window.SIAGA_MAGMA_API_DATA = volcanoes;

        console.log('✅ Volcano data available in window.SIAGA_MAGMA_API_DATA');

        // Dispatch custom event for app.js to listen
        window.dispatchEvent(new CustomEvent('volcanoDataLoaded', {
            detail: { volcanoes }
        }));
    }

    /**
     * Expose API methods globally
     */
    window.SiagaMAGMA_API = {
        fetchVolcanoes,
        fetchVolcano,
        fetchVolcanoReports,
        fetchCriticalVolcanoes,
        fetchVolcanoesByLevel,
        getState: () => apiState,
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAPI);
    } else {
        initializeAPI();
    }

})();
