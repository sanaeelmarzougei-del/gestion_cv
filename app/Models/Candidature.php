<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Candidature extends Model {
    protected $fillable = ['user_id','stage_id','cv_path','cv_data','matching_score','matching_raisons'];
    protected $casts    = ['cv_data' => 'array'];
    public function user()  { return $this->belongsTo(User::class); }
    public function stage() { return $this->belongsTo(Stage::class); }
}
