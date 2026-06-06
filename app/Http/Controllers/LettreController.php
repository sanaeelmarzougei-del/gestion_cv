<?php
namespace App\Http\Controllers;
use App\Models\Candidature;
use App\Models\Lettre;
use App\Traits\CallsAI;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class LettreController extends Controller {
    use CallsAI;

    public function index() {
        return Inertia::render('Lettres', [
            'lettres'      => Lettre::where('user_id', auth()->id())->with('stage')->get(),
            'candidatures' => Candidature::where('user_id', auth()->id())->with('stage')->get(),
        ]);
    }
    public function generate(Request $request) {
        $request->validate(['stage_id' => 'required|exists:stages,id']);
        $candidature = Candidature::where('user_id', auth()->id()) ->where('stage_id', $request->stage_id)->first();
        if (!$candidature) {
            return back()->withErrors(['stage_id' => 'Aucune candidature trouvée pour ce stage. Déposez d\'abord un CV.']);
        }
        $stage   = $candidature->stage;
        $contenu = $this->callAI(
            'Rédige une lettre de motivation professionnelle en français pour le poste: ' . $stage->titre
            . ' chez ' . $stage->entreprise . ' à ' . $stage->ville . '. '
            . 'Informations du candidat: ' . json_encode($candidature->cv_data, JSON_UNESCAPED_UNICODE)
            . '. La lettre doit être formelle, personnalisée et convaincante.'
        );
        if (!$contenu) {
            return back()->withErrors(['stage_id' => 'Erreur lors de la génération. Réessayez.']);
        }
        $fileName = 'lettre_' . auth()->id() . '_' . $request->stage_id . '.txt';
        Storage::disk('public')->put('lettres/' . $fileName, $contenu);
        Lettre::updateOrCreate(
            ['user_id' => auth()->id(), 'stage_id' => $request->stage_id],
            ['contenu' => $contenu, 'fichier_path' => 'lettres/' . $fileName]
        );
        return redirect()->route('lettres.index')->with('success', 'Lettre générée avec succès👍');
    }
    public function download($id) {
        $lettre = Lettre::where('user_id', auth()->id())->findOrFail($id);
        return Storage::disk('public')->download($lettre->fichier_path);
    }
}
