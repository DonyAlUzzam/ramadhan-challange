<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ChallengeController;
use App\Http\Controllers\LeaderboardController;
use App\Http\Controllers\GroupController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\GroupChallengeController;
use App\Http\Controllers\ActivityController;
use App\Http\Controllers\DashboardController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


// Route::middleware(['auth'])->group(function () {
// Route::middleware(['auth'])->group(function () {

    // Route::get('/dashboard', function () {
    //     return Inertia::render('Dashboard');
    // })->name('dashboard');

    Route::get('/manage', function () {
        return Inertia::render('Manage/Index');
    });

    Route::get('/squad', function () {
        return Inertia::render('Squad');
    });

// });

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', [DashboardController::class,'index'])
        ->name('dashboard');

    Route::get('/manage', [ChallengeController::class,'index']);

    Route::post('/challenge', [ChallengeController::class,'store']);

    Route::post('/challenge/toggle', [ChallengeController::class,'toggle']);

    Route::get('/leaderboard', [LeaderboardController::class, 'index']);

    Route::get('/groups', [GroupController::class, 'index']);

    Route::post('/groups/create', [GroupController::class, 'store']);

    Route::post('/groups/join', [GroupController::class, 'join']);

    Route::delete('/groups/{group}', [GroupController::class, 'destroy'])
        ->middleware('auth')
        ->name('groups.destroy');

    Route::post('/groups/{group}/challenge', [GroupChallengeController::class,'store']);

    Route::get('/feed', [ActivityController::class,'feed']);
    Route::get('/groups/{group}', [LeaderboardController::class,'show'])
            ->name('groups.show');
});


Route::post('/logout', function (Request $request) {

    Auth::logout();

    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/login');

})->middleware('auth')->name('logout');

require __DIR__.'/auth.php';
