<?php
namespace Database\Seeders;
use App\Models\Stage;
use Illuminate\Database\Seeder;

class StageSeeder extends Seeder {
    public function run(): void {
        $stages = [
            ['titre'=>'Développeur Full Stack','description'=>'Développement d\'applications web avec React et Laravel.','entreprise'=>'TechCorp Maroc','ville'=>'Casablanca','competences_requises'=>'React, Laravel, MySQL, REST API, Git'],
            ['titre'=>'Data Analyst','description'=>'Analyse de données et création de tableaux de bord.','entreprise'=>'Analytix SA','ville'=>'Rabat','competences_requises'=>'Python, SQL, Power BI, Excel, statistiques'],
            ['titre'=>'Développeur Mobile','description'=>'Création d\'applications mobiles iOS et Android.','entreprise'=>'MobileFirst','ville'=>'Marrakech','competences_requises'=>'React Native, Flutter, Firebase, API REST'],
            ['titre'=>'DevOps Engineer','description'=>'Gestion de l\'infrastructure cloud et automatisation.','entreprise'=>'CloudSystems','ville'=>'Casablanca','competences_requises'=>'Docker, Kubernetes, AWS, CI/CD, Linux'],
            ['titre'=>'Développeur Frontend','description'=>'Intégration de maquettes et développement UI.','entreprise'=>'DigitalAgency','ville'=>'Tanger','competences_requises'=>'React, Vue.js, CSS, Figma, JavaScript'],
            ['titre'=>'Ingénieur IA / ML','description'=>'Développement de modèles de machine learning.','entreprise'=>'AI Solutions','ville'=>'Casablanca','competences_requises'=>'Python, TensorFlow, scikit-learn, pandas, NLP'],
        ];
        foreach ($stages as $s) Stage::firstOrCreate(['titre'=>$s['titre'],'entreprise'=>$s['entreprise']], $s);
    }
}
