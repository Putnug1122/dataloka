<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\DataSelectionController;
use App\Http\Controllers\AnalysisController;
use App\Http\Controllers\IKUController;
use App\Http\Controllers\GeografisController;
use App\Http\Controllers\DokumentasiController;
use App\Http\Controllers\AdminController;

Route::get('/', [HomeController::class, 'index'])->name('home');

// Dashboard - accessible without authentication
Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');
Route::get('api/dashboard', [\App\Http\Controllers\DashboardController::class, 'api']);

// Testimonials routes
Route::get('/testimonials', [TestimonialController::class, 'index'])->name('testimonials');
Route::get('/api/testimonials', [TestimonialController::class, 'api']);
Route::post('/api/testimonials', [TestimonialController::class, 'store']);

// Data Selection routes
Route::get('/data-selection', [DataSelectionController::class, 'index'])->name('data-selection');
Route::get('/api/data-selection', [DataSelectionController::class, 'api']);

// Analysis routes
Route::get('/analysis', [AnalysisController::class, 'index'])->name('analysis');

// IKU routes
Route::get('/iku', [IKUController::class, 'index'])->name('iku');

// Geografis routes
Route::get('/geografis', [GeografisController::class, 'index'])->name('geografis');

// Dokumentasi routes
Route::get('/dokumentasi', [DokumentasiController::class, 'index'])->name('dokumentasi');

// Unauthorized page
Route::get('/unauthorized', function () {
    return Inertia::render('unauthorized');
})->name('unauthorized');

// Admin routes - require authentication and admin role
Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'index'])->name('index');
    
    // Categories
    Route::get('/categories', [AdminController::class, 'categories'])->name('categories');
    Route::post('/categories', [AdminController::class, 'storeCategory'])->name('categories.store');
    Route::put('/categories/{id}', [AdminController::class, 'updateCategory'])->name('categories.update');
    Route::delete('/categories/{id}', [AdminController::class, 'deleteCategory'])->name('categories.delete');
    
    // Indicators
    Route::get('/indicators', [AdminController::class, 'indicators'])->name('indicators');
    Route::post('/indicators', [AdminController::class, 'storeIndicator'])->name('indicators.store');
    Route::put('/indicators/{id}', [AdminController::class, 'updateIndicator'])->name('indicators.update');
    Route::delete('/indicators/{id}', [AdminController::class, 'deleteIndicator'])->name('indicators.delete');
    
    // Values
    Route::get('/values', [AdminController::class, 'values'])->name('values');
    Route::post('/values', [AdminController::class, 'storeValue'])->name('values.store');
    Route::put('/values/{id}', [AdminController::class, 'updateValue'])->name('values.update');
    Route::delete('/values/{id}', [AdminController::class, 'deleteValue'])->name('values.delete');
    
    // Testimonials
    Route::get('/testimonials', [AdminController::class, 'testimonials'])->name('testimonials');
    Route::put('/testimonials/{id}', [AdminController::class, 'updateTestimonial'])->name('testimonials.update');
    Route::patch('/testimonials/{id}/toggle-visibility', [AdminController::class, 'toggleTestimonialVisibility'])->name('testimonials.toggle');
    Route::delete('/testimonials/{id}', [AdminController::class, 'deleteTestimonial'])->name('testimonials.delete');
    
    // Helper routes
    Route::get('/categories-list', [AdminController::class, 'getCategories'])->name('categories.list');
    Route::get('/indicators-list', [AdminController::class, 'getIndicators'])->name('indicators.list');
});

require __DIR__.'/settings.php';
