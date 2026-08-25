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
use App\Http\Controllers\UserManagementController;
use App\Http\Controllers\SuperAdminDataApprovalController;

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

// Public API: GeoJSON for map (point layers from DB) – throttled to prevent DDoS
Route::get('/api/geografis/{layer}', [App\Http\Controllers\GeografisFacilityController::class, 'geojson'])
    ->where('layer', 'schools|faskes|destinations')
    ->middleware('throttle:geografis-api');

// Dokumentasi routes
Route::get('/dokumentasi', [DokumentasiController::class, 'index'])->name('dokumentasi');

// Unauthorized page
Route::get('/unauthorized', function () {
    return Inertia::render('unauthorized');
})->name('unauthorized');

// Admin routes - require authentication and admin role; throttle to limit abuse
Route::middleware(['auth', 'verified', 'admin', 'throttle:admin-api'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'index'])->name('index');
    
    // Categories
    Route::get('/categories', [AdminController::class, 'categories'])->name('categories');
    Route::post('/categories', [AdminController::class, 'storeCategory'])->name('categories.store');
    Route::put('/categories/{id}', [AdminController::class, 'updateCategory'])->name('categories.update');
    Route::post('/categories/{id}/approve', [AdminController::class, 'approveCategory'])->name('categories.approve');
    Route::post('/categories/{id}/reject', [AdminController::class, 'rejectCategory'])->name('categories.reject');
    Route::delete('/categories/{id}', [AdminController::class, 'deleteCategory'])->name('categories.delete');
    
    // Indicators
    Route::get('/indicators', [AdminController::class, 'indicators'])->name('indicators');
    Route::post('/indicators', [AdminController::class, 'storeIndicator'])->name('indicators.store');
    Route::put('/indicators/{id}', [AdminController::class, 'updateIndicator'])->name('indicators.update');
    Route::post('/indicators/{id}/approve', [AdminController::class, 'approveIndicator'])->name('indicators.approve');
    Route::post('/indicators/{id}/reject', [AdminController::class, 'rejectIndicator'])->name('indicators.reject');
    Route::delete('/indicators/{id}', [AdminController::class, 'deleteIndicator'])->name('indicators.delete');
    
    // Values
    Route::get('/values', [AdminController::class, 'values'])->name('values');
    Route::post('/values', [AdminController::class, 'storeValue'])->name('values.store');
    Route::put('/values/{id}', [AdminController::class, 'updateValue'])->name('values.update');
    Route::post('/values/{id}/approve', [AdminController::class, 'approveValue'])->name('values.approve');
    Route::post('/values/{id}/reject', [AdminController::class, 'rejectValue'])->name('values.reject');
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

// Geografis facilities (admin or operator) – throttle list/store/update; stricter on import
Route::middleware(['auth', 'verified', 'admin.or.operator', 'throttle:admin-api'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/geografis-facilities', [App\Http\Controllers\GeografisFacilityController::class, 'index'])->name('geografis-facilities.index');
    Route::post('/geografis-facilities', [App\Http\Controllers\GeografisFacilityController::class, 'store'])->name('geografis-facilities.store');
    Route::put('/geografis-facilities/{id}', [App\Http\Controllers\GeografisFacilityController::class, 'update'])->name('geografis-facilities.update');
    Route::delete('/geografis-facilities/{id}', [App\Http\Controllers\GeografisFacilityController::class, 'destroy'])->name('geografis-facilities.destroy');
    Route::get('/geografis-facilities/template/{layer}', [App\Http\Controllers\GeografisFacilityController::class, 'downloadTemplate'])->name('geografis-facilities.template');
    Route::post('/geografis-facilities/import/{layer}', [App\Http\Controllers\GeografisFacilityController::class, 'import'])
        ->name('geografis-facilities.import')
        ->middleware('throttle:import-upload');
});

// Super admin routes - manage users & organizations
Route::middleware(['auth', 'verified', 'super_admin', 'throttle:admin-api'])->prefix('super-admin')->name('super-admin.')->group(function () {
    Route::get('/users', [UserManagementController::class, 'index'])->name('users.index');
    Route::get('/users/list', [UserManagementController::class, 'list'])->name('users.list');
    Route::post('/users', [UserManagementController::class, 'store'])->name('users.store');
    Route::put('/users/{user}', [UserManagementController::class, 'update'])->name('users.update');
    Route::delete('/users/{user}', [UserManagementController::class, 'destroy'])->name('users.destroy');

    Route::get('/data-approvals', [SuperAdminDataApprovalController::class, 'index'])->name('data-approvals.index');
    Route::get('/data-approvals/pending', [SuperAdminDataApprovalController::class, 'pending'])->name('data-approvals.pending');

    // IKU management (super admin only)
    Route::get('/iku', [\App\Http\Controllers\IkuManagementController::class, 'index'])->name('iku.index');
    Route::get('/iku/data', [\App\Http\Controllers\IkuManagementController::class, 'data'])->name('iku.data');
    Route::put('/iku/values', [\App\Http\Controllers\IkuManagementController::class, 'updateValues'])->name('iku.values.update');

    // Approve / reject actions (delegates to AdminController which already guards with assertSuperAdmin)
    Route::post('/categories/{id}/approve', [AdminController::class, 'approveCategory'])->name('categories.approve');
    Route::post('/categories/{id}/reject', [AdminController::class, 'rejectCategory'])->name('categories.reject');
    Route::post('/indicators/{id}/approve', [AdminController::class, 'approveIndicator'])->name('indicators.approve');
    Route::post('/indicators/{id}/reject', [AdminController::class, 'rejectIndicator'])->name('indicators.reject');
    Route::post('/values/{id}/approve', [AdminController::class, 'approveValue'])->name('values.approve');
    Route::post('/values/{id}/reject', [AdminController::class, 'rejectValue'])->name('values.reject');
});

require __DIR__.'/settings.php';
