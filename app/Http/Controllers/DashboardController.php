<?php
namespace App\Http\Controllers;
use App\Models\Candidature;
use App\Models\Lettre;
use App\Models\Stage;
use Inertia\Inertia;

class DashboardController extends Controller {
    public function index() {
        $uid = auth()->id();
        return Inertia::render('Dashboard', [
            'stats' => [
                'candidatures' => Candidature::where('user_id', $uid)->count(),
                'lettres'      => Lettre::where('user_id', $uid)->count(),
                'stages'       => Stage::count(),
                'best_score'   => Candidature::where('user_id', $uid)->max('matching_score') ?? 0,
            ],
            'recent' => Candidature::where('user_id', $uid)
                ->with('stage')->orderByDesc('created_at')->take(5)->get(),
        ]);
    }
}
