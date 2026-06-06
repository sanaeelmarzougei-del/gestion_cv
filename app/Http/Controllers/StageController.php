<?php
namespace App\Http\Controllers;
use App\Models\Stage;
use Inertia\Inertia;
use Illuminate\Http\Request;

class StageController extends Controller {
    public function index() {
        return Inertia::render('Welcome', ['stages' => Stage::all()]);
    }
     public function store(Request $request)
    {
        $request->validate([
            'titre'                => 'required|string|max:255',
            'entreprise'           => 'required|string|max:255',
            'description'          => 'required|string',
            'competences_requises' => 'required|string',
            'ville'                => 'nullable|string|max:255',
            'duree'                => 'nullable|string|max:100',
            'type'                 => 'nullable|string|max:100',
        ]);
 
        Stage::create($request->only([
            'titre', 'entreprise', 'description',
            'competences_requises', 'ville', 'duree', 'type',
        ]));
 
        return redirect()->route('entreprise')
            ->with('success', '👍 Votre offre a été publiée avec succès !');
    }

}
