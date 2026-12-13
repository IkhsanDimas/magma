<?php

use App\Http\Controllers\Api\VolcanoController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// MAGMA API Volcano Endpoints
Route::prefix('volcanoes')->group(function () {
    Route::get('/', [VolcanoController::class, 'index']);
    Route::get('/critical', [VolcanoController::class, 'critical']);
    Route::get('/level/{level}', [VolcanoController::class, 'byLevel']);
    Route::get('/{code}', [VolcanoController::class, 'show']);
    Route::get('/{code}/reports', [VolcanoController::class, 'reports']);
});
