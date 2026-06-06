<?php
namespace App\Traits;
use Illuminate\Support\Facades\Http;

trait CallsAI {
    protected function callAI(string $prompt, int $maxTokens = 1024): string {
        $apiKey = env('GROQ_API_KEY', env('ANTHROPIC_API_KEY', ''));
        $model  = env('CLAUDE_MODEL', 'llama-3.3-70b-versatile');
        $isGroq = str_contains($model, 'llama') || str_contains($model, 'mixtral');

        try {
            if ($isGroq) {
                $res = Http::withoutVerifying()->withToken($apiKey)
                    ->post('https://api.groq.com/openai/v1/chat/completions', [
                        'model'      => $model,
                        'messages'   => [['role' => 'user', 'content' => $prompt]],
                        'max_tokens' => $maxTokens,
                    ]);
                return $res->json('choices.0.message.content') ?? '';
            } else {
                $res = Http::withoutVerifying()
                    ->withHeaders(['x-api-key' => $apiKey, 'anthropic-version' => '2023-06-01'])
                    ->post('https://api.anthropic.com/v1/messages', [
                        'model'      => $model,
                        'max_tokens' => $maxTokens,
                        'messages'   => [['role' => 'user', 'content' => $prompt]],
                    ]);
                return $res->json('content.0.text') ?? '';
            }
        } catch (\Exception $e) {
            return '';
        }
    }

    protected function callAIChat(array $messages, string $system = '', int $maxTokens = 1024): string {
        $apiKey = env('GROQ_API_KEY', env('ANTHROPIC_API_KEY', ''));
        $model  = env('CLAUDE_MODEL', 'llama-3.3-70b-versatile');
        $isGroq = str_contains($model, 'llama') || str_contains($model, 'mixtral');

        try {
            if ($isGroq) {
                $msgs = $system ? [['role'=>'system','content'=>$system], ...$messages] : $messages;
                $res  = Http::withoutVerifying()->withToken($apiKey)
                    ->post('https://api.groq.com/openai/v1/chat/completions', [
                        'model' => $model, 'messages' => $msgs, 'max_tokens' => $maxTokens,
                    ]);
                return $res->json('choices.0.message.content') ?? '';
            } else {
                $res = Http::withoutVerifying()
                    ->withHeaders(['x-api-key'=>$apiKey,'anthropic-version'=>'2023-06-01'])
                    ->post('https://api.anthropic.com/v1/messages', [
                        'model'=>$model,'max_tokens'=>$maxTokens,
                        'system'=>$system,'messages'=>$messages,
                    ]);
                return $res->json('content.0.text') ?? '';
            }
        } catch (\Exception $e) {
            return '';
        }
    }
}
