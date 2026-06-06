import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Entreprise({ auth }) {
    const page = usePage();
    const successMessage = page.props.flash?.success || '';
    const [form, setForm] = useState({titre: '', entreprise: '', ville: '', description: '', competences_requises: '', duree: '',type: 'Stage'
    });
    const [success, setSuccess] = useState(successMessage);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    function handleChange(event) {
    const name = event.target.name;
    const value = event.target.value;
    setForm({...form, [name]: value});
}
  function handleSubmit() {
    if (form.titre === '' ||form.entreprise === '' ||form.description === '' ||form.competences_requises === '') {
        setError('Veuillez remplir tous les champs obligatoires.');
        return;
    }
    setLoading(true);
    setError('');
    setSuccess('');
    router.post(route('stages.store'),form,
        {
            preserveScroll: true,
            onSuccess: function () {
                setSuccess( ' Votre offre a été publiée avec succès !');
                setForm({titre: '',entreprise: '',ville: '',description: '',competences_requises: '',duree: '',type: 'Stage'});
            },
onError: function () {
setError('Erreur lors de la publication. Vérifiez les champs.');
            },
onFinish: function () {setLoading(false);}
        }
    );}
    return (
        <div style={s.page}>
            <Head title="Espace Entreprise — CV Matcher" />
            <nav style={s.nav}>
                <Link href={route('home')} style={s.navBrand}>
                    <span>⚡</span>
                    <span style={s.navTitle}>CV Matcher</span>
                </Link>
                <div style={s.navLinks}>
                    <Link href={route('home')} style={s.navLink}>Accueil</Link>
                    {auth?.user ? (<Link href={route('dashboard')} style={s.navBtn}>Mon espace →</Link>
                    ) : (
                        <Link href={route('login')} style={s.navBtn}>Se connecter</Link>
                    )}
                </div>
            </nav>
            <div style={s.container}>
                <div style={s.left}>
                    <div style={s.leftBadge}>🏢 ESPACE ENTREPRISE</div>
                    <h1 style={s.leftTitle}>Publiez votre offre de stage</h1>
                    <p style={s.leftSub}>Trouvez les meilleurs talents grâce à notre plateforme propulsée par l'IA.</p>
                    <div style={s.benefits}>
                        {[
                            { icon: '🎯', title: 'Candidats qualifiés',desc: "L'IA analyse et filtre les CV automatiquement" },
                            { icon: '⚡', title: 'Publication rapide',desc: 'Votre offre est visible immédiatement' },
                            { icon: '📊', title: 'Score de matching',desc: 'Recevez des candidats avec un score de compatibilité' },
                            { icon: '✉️', title: 'Lettres personnalisées',desc: "Chaque candidat reçoit une lettre adaptée à votre offre" },
                        ].map((b, i) => (
                            <div key={i} style={s.benefit}>
                                <div style={s.benefitIcon}>{b.icon}</div>
                                <div><div style={s.benefitTitle}>{b.title}</div>
                                    <div style={s.benefitDesc}>{b.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div style={s.right}>
                    <div style={s.formTitle}>📋 Détails de l'offre</div>
    {success ? <div style={s.success}>{success}</div> : null}
    {error ? <div style={s.errorBox}>{error}</div> : null}
                    <div style={s.row2}>
                        <div style={s.field}>
                            <label style={s.label}>Titre du poste *</label>
                            <input style={s.input} name="titre" placeholder="Ex: Développeur Full Stack"
                                value={form.titre} onChange={handleChange} />
                        </div>
                        <div style={s.field}>
                            <label style={s.label}>Nom de l'entreprise *</label>
                            <input style={s.input} name="entreprise" placeholder="Ex: TechCorp Maroc" value={form.entreprise} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={s.row2}>
                        <div style={s.field}>
                            <label style={s.label}>Ville</label>
                            <input style={s.input} name="ville" placeholder="Ex: Casablanca"value={form.ville} onChange={handleChange} />
                        </div>
                        <div style={s.field}>
                            <label style={s.label}>Durée</label>
                            <input style={s.input} name="duree" placeholder="Ex: 2 mois, 6 mois..." value={form.duree} onChange={handleChange} />
                        </div>
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Type</label>
                        <select style={s.input} name="type" value={form.type} onChange={handleChange}>
                            <option>Stage</option>
                            <option>Stage PFE</option>
                            <option>Stage d'observation</option>
                            <option>Alternance</option>
                        </select>
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Description du poste *</label>
                        <textarea style={{ ...s.input, height: 100, resize: 'vertical' }}name="description" placeholder="Décrivez les missions, responsabilités et objectifs du stage..." value={form.description} onChange={handleChange} />
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Compétences requises *</label>
                        <textarea style={{ ...s.input, height: 80, resize: 'vertical' }} name="competences_requises"placeholder="entre un langage"value={form.competences_requises} onChange={handleChange} />
                    </div>
                    <button style={{ ...s.btn, opacity: loading ? .7 : 1 }}onClick={handleSubmit} disabled={loading}>
                        {loading ? '⏳ Publication en cours...' : "🚀 Publier l'offre"}
                    </button>
                    <div style={s.note}>
                        * Les candidats verront votre offre et pourront postuler avec leur CV analysé par l'IA
                    </div>
                </div>
            </div>
        </div>
    );
}

const s = {
    page:         { minHeight: '100vh', background: '#f3f6f9', fontFamily: "'Segoe UI', system-ui, sans-serif" },
    nav:          { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 40px', background: '#0a2540' },
    navBrand:     { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
    navTitle:     { fontSize: 18, fontWeight: 700, color: '#fff' },
    navLinks:     { display: 'flex', gap: 12, alignItems: 'center' },
    navLink:      { color: '#90a4ae', fontSize: 14, textDecoration: 'none' },
    navBtn:       { padding: '8px 18px', background: '#0073b1', border: 'none', borderRadius: 8, color: '#fff', fontSize: 14, cursor: 'pointer', textDecoration: 'none' },
    container:    { display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 32, maxWidth: 1100, margin: '40px auto', padding: '0 24px' },
    left:         { padding: '8px 0' },
    leftBadge:    { fontSize: 11, fontWeight: 700, color: '#0073b1', letterSpacing: 1, marginBottom: 16 },
    leftTitle:    { fontSize: 30, fontWeight: 800, color: '#0a2540', margin: '0 0 12px', lineHeight: 1.2 },
    leftSub:      { fontSize: 15, color: '#546e7a', lineHeight: 1.7, marginBottom: 32 },
    benefits:     { display: 'flex', flexDirection: 'column', gap: 20 },
    benefit:      { display: 'flex', gap: 14, alignItems: 'flex-start' },
    benefitIcon:  { fontSize: 24, width: 44, height: 44, background: '#e3f2fd', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    benefitTitle: { fontSize: 14, fontWeight: 700, color: '#0a2540', marginBottom: 3 },
    benefitDesc:  { fontSize: 13, color: '#546e7a', lineHeight: 1.5 },
    right:        { background: '#fff', border: '1px solid #e8edf2', borderRadius: 16, padding: 28 },
    formTitle:    { fontSize: 16, fontWeight: 700, color: '#0a2540', marginBottom: 20 },
    success:      { background: '#e8f5e9', border: '1px solid #a5d6a7', borderRadius: 8, padding: '10px 14px', color: '#2e7d32', fontSize: 13, marginBottom: 16 },
    errorBox:     { background: '#fce4ec', border: '1px solid #f8bbd9', borderRadius: 8, padding: '10px 14px', color: '#c62828', fontSize: 13, marginBottom: 16 },
    row2:         { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
    field:        { marginBottom: 14 },
    label:        { fontSize: 12, fontWeight: 600, color: '#1a2a3a', display: 'block', marginBottom: 5 },
    input:        { width: '100%', padding: '10px 12px', border: '1px solid #e8edf2', borderRadius: 8, fontSize: 14, color: '#1a2a3a', background: '#f3f6f9', outline: 'none', boxSizing: 'border-box' },
    btn:          { width: '100%', padding: 13, background: '#0073b1', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: 'pointer', marginTop: 8 },
    note:         { fontSize: 12, color: '#90a4ae', textAlign: 'center', marginTop: 12, lineHeight: 1.5 },
};