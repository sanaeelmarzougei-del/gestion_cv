<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Lettre extends Model {
    protected $fillable = ['user_id','stage_id','contenu','fichier_path'];
    public function user()  { return $this->belongsTo(User::class); }
    public function stage() { return $this->belongsTo(Stage::class); }
}
