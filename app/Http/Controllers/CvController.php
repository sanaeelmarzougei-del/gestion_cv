<?php

namespace App\Http\Controllers;

use App\Models\Candidature;
use App\Models\Stage;
use App\Traits\CallsAI;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CvController extends Controller
{
    use CallsAI;
    public function index()
    {
        return Inertia::render('CvUpload', ['stages' => Stage::all(),
            'candidatures' => Candidature::where('user_id',auth()->id())->with('stage')->get(),
        ]);
    }
    public function upload(Request $request)
    {
        $request->validate([
            'cv' => 'required|file|mimes:pdf|max:5120',
            'stage_id' => 'required|exists:stages,id',
        ]);
        $file = $request->file('cv');
        $path = $file->store('cvs', 'public');
        $pdfText = $this->extractPdf( storage_path('app/public/' . $path));
        $raw = $this->callAI(
            'Extrais les informations de ce CV. Retourne UNIQUEMENT un JSON valide sans markdown ni backticks avec cette structure exacte: '
            . '{"nom":"","prenom":"","email":"","telephone":"","competences":[],"formation":"","experience":""} '
            . 'CV: ' . $pdfText
        );
        $cleanJson = preg_replace( '/```json|```/', '', trim($raw));
        $cvData = json_decode($cleanJson, true);
        if (!$cvData) { $cvData = [];}
        Candidature::updateOrCreate(
            ['user_id' => auth()->id(),
            'stage_id' => $request->stage_id
            ],
            ['cv_path' => $path,
                'cv_data' => $cvData,
                'matching_score' => 0,
                'matching_raisons' => null ]
        );
        return redirect()->route('cv.index')->with( 'success','CV analysé avec succès par l\'IA 👍');
    }

    private function extractPdf(string $filePath): string
    {
        try { $parser = new \Smalot\PdfParser\Parser();
 return $parser->parseFile($filePath)->getText();
        } catch (\Exception $e) {return 'Impossible de lire le PDF.';
        }
    }
}