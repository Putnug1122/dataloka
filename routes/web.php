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

Route::get('/', [HomeController::class, 'index'])->name('home');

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

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');
    Route::get('api/dashboard', [\App\Http\Controllers\DashboardController::class, 'api']);
});

require __DIR__.'/settings.php';
