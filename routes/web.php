<?php
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\StageController;
use App\Http\Controllers\CvController;
use App\Http\Controllers\AiCvController;
use App\Http\Controllers\MatchingController;
use App\Http\Controllers\LettreController;
use App\Http\Controllers\ChatController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [StageController::class, 'index'])->name('home');
Route::get('/entreprise', fn() => Inertia::render('Entreprise'))->name('entreprise');
Route::post('/stages', [StageController::class, 'store'])->name('stages.store');

require __DIR__.'/auth.php';

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/cv',[CvController::class, 'index'])->name('cv.index');
    Route::post('/cv/upload', [CvController::class, 'upload'])->name('cv.upload');
    // Route::get('/cvs/{cv}', [CvController::class, 'show'])->name('cvs.show');
    Route::get('/matching',[MatchingController::class, 'index'])->name('matching.index');
    Route::post('/matching/{id}/calculate',[MatchingController::class, 'calculate'])->name('matching.calculate');
    Route::get('/lettres', [LettreController::class, 'index'])->name('lettres.index');
    Route::post('/lettres/generate',[LettreController::class, 'generate'])->name('lettres.generate');
    Route::get('/lettres/{id}/download',[LettreController::class, 'download'])->name('lettres.download');
    Route::get('/chatbot',[ChatController::class, 'index'])->name('chatbot.index');
    Route::post('/chatbot/send',[ChatController::class, 'send'])->name('chatbot.send');
    Route::get('/profile',[ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile',[ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile',[ProfileController::class, 'destroy'])->name('profile.destroy');
});
// Route::resource('cvs', CvController::class);