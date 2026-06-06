<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Stage extends Model {
    protected $fillable = ['titre','description','entreprise','ville','competences_requises'];
    public function candidatures() { return $this->hasMany(Candidature::class); }
}
