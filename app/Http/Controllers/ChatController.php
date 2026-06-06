<?php
namespace App\Http\Controllers;
use App\Traits\CallsAI;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ChatController extends Controller {
    use CallsAI;

    public function index() {
        return Inertia::render('Chatbot');
    }
     public function send(Request $request)
    {
        $request->validate(['message' => 'required|string|max:2000']);
        $history = $request->input('history', []);
        $newHistory = [];
        foreach ($history as $item) {
            $newHistory[] = ['role' => $item['role'], 'content' => $item['content'] ];
        }
        $newHistory[] = [ 'role' => 'user', 'content' => $request->message];
        $reply = $this->callAIChat(
            $newHistory,
            'Tu es un assistant spécialisé en recrutement et emploi au Maroc et en France. Tu aides les candidats à améliorer leur CV, préparer les entretiens, et rédiger des lettres de motivation. Réponds toujours en français de façon claire et utile.',
            1024
        );
        if (!$reply) {
            return response()->json(['error' => 'Erreur API. Réessayez.'], 500);
        }
        $newHistory[] = ['role' => 'assistant','content' => $reply];
        return response()->json([
            'reply' => $reply,
            'history' => $newHistory
        ]);
    }
}
