<?php
namespace App\Http\Controllers;
use App\Models\Candidature;
use App\Traits\CallsAI;
use Inertia\Inertia;

class MatchingController extends Controller {
    use CallsAI;

    public function index() {
        return Inertia::render('Matching', [
            'candidatures' => Candidature::where('user_id', auth()->id())->with('stage')->orderByDesc('matching_score')->get(),
        ]);
    }
    public function calculate($id)
{
    $candidature = Candidature::where('user_id',auth()->id())->findOrFail($id);
    $stage = $candidature->stage;
    $prompt ='Compare ce candidat avec cette offre d\'emploi. '
        . 'Retourne UNIQUEMENT un JSON valide sans markdown: '
        . '{"score":75,"raisons":"..."} '
        . 'Candidat: '. json_encode(
            $candidature->cv_data,
            JSON_UNESCAPED_UNICODE) . ' Offre - Titre: ' . $stage->titre . ', Entreprise: ' . $stage->entreprise . ', Compétences requises: '
        . $stage->competences_requises;
    $response = $this->callAI( $prompt, 512);
    $cleanResponse = preg_replace( '/```json|```/', '', trim($response));
    $result = json_decode( $cleanResponse, true);
    if (!$result) {
        $result = [];
    }
    $candidature->update(['matching_score' => $result['score'] ?? 0,'matching_raisons' => $result['raisons'] ?? '',]);
    return redirect()->route( 'matching.index');
}
}
