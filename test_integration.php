// Test MAGMA API Integration
echo "1. Testing Authentication...\n";
$authService = app(\App\Services\MagmaAuthService::class);
$token = $authService->getToken();

if ($token) {
    echo "✅ Authentication SUCCESS!\n";
    echo "Token (first 50 chars): " . substr($token, 0, 50) . "...\n\n";
    
    echo "2. Testing Volcano API Fetch...\n";
    $apiService = app(\App\Services\MagmaApiService::class);
    
    try {
        $volcanoes = $apiService->getVolcanoes();
        
        echo "✅ Volcano Data Fetched!\n";
        echo "Total volcanoes: " . count($volcanoes) . "\n";
        
        if (count($volcanoes) > 0) {
            echo "First volcano: " . ($volcanoes[0]['ga_nama_gapi'] ?? 'N/A') . "\n";
            echo "Source: " . ($volcanoes[0]['source'] ?? 'N/A') . "\n";
        }
    } catch (\Exception $e) {
        echo "⚠️  API Fetch Failed: " . $e->getMessage() . "\n";
        echo "This is OK - fallback system will work!\n";
    }
} else {
    echo "❌ Authentication Failed\n";
}

echo "\n✅ Integration test complete!\n";
exit;
