import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function Welcome({ auth, stages = [] }) {
    const [showStages, setShowStages] = useState(false);
    const [showHow,    setShowHow]    = useState(false);
    const [search,     setSearch]     = useState('');
    const [ville,      setVille]      = useState('');
    const [results,    setResults]    = useState([]);
    const [searched,   setSearched]   = useState(false);

    function handleSearch(){
    const filtered = stages.filter((s) => {
        let x = true;
        if (search) {
            const titre = s.titre?.toLowerCase() || "";
            const entreprise = s.entreprise?.toLowerCase() || "";
            if (titre.includes(search.toLowerCase()) ||
                entreprise.includes(search.toLowerCase())){
                x = true;
            } 
            else {x = false;}
        }
        if (ville) {
            const villeStage = s.ville?.toLowerCase() || "";
            if (x &&
                villeStage.includes(ville.toLowerCase())) {
                x = true;
            } 
            else {x = false;}
        }
        return x;
    });
    setResults(filtered);
    setSearched(true);
    setShowStages(false);
    setTimeout(() => {
        document
            .getElementById("results")
            ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
};

const handleShowHow = () => {
    setShowHow(!showHow);
    setShowStages(false);
};
    return (
        <div style={s.page}>
            <Head title="Accueil — CV Matcher" />
            <nav style={s.nav}>
                <div style={s.brand}>
                    <div style={s.brandIcon}>⚡</div>
                    <span style={s.brandName}>Stages</span>
                </div>
                <div style={s.navLinks}>
                    <button style={s.navLink} onClick={() => {
        const value = !showStages;
        setShowStages(value);
        setShowHow(false);}}>Stages ({stages.length}) {showStages ? '▲' : '▼'}
             </button>
                    <a href="/entreprise" style={s.btnEntreprise}>
                        🏢 Espace Entreprise</a>
                    <button style={s.navLink} onClick={handleShowHow}>
                   Comment ça marche {showHow ? '▲' : '▼'}
               </button>
                    {auth?.user ? (<Link href={route('dashboard')} style={s.btnPrimary}>Mon espace →</Link>)
          : (<><Link href={route('login')}    style={s.btnSecondary}>Se connecter</Link>
                            <Link href={route('register')} style={s.btnPrimary}>S'inscrire</Link></> 
                    )}
                </div>
            </nav>
            {showStages ? (
    <div style={s.dropdown}>
        <div style={s.dropTitle}>
            🏢 Toutes les offres de stage ({stages.length})
        </div>
        <div style={s.dropGrid}>
            {stages.map((st) => (
                <div key={st.id} style={s.dropCard}>
                    <div style={s.dropCardTitle}>{st.titre}</div>
                    <div style={s.dropCardSub}>{st.entreprise} · {st.ville}</div>
                    <div style={s.dropCardSkills}>{st.competences_requises}</div>
                    <Link href={route('register')}style={s.dropCardBtn}> Postuler →</Link>
                </div>
            ))}
        </div>
    </div>
) : null}
{showHow ? (
    <div style={s.dropdown}>
        <div style={s.dropTitle}>📋 Conditions et étapes pour postuler</div>
        <div style={s.howGrid}>
            <div style={s.howCard}>
                <div style={s.howStep}>01</div>
                <div style={s.howIcon}>📄</div>
                <div style={s.howCardTitle}>Créez votre compte</div>
                <div style={s.howDesc}>Inscrivez-vous gratuitement avec votre email.</div></div>
            <div style={s.howCard}>
                <div style={s.howStep}>02</div>
                <div style={s.howIcon}>📤</div>
                <div style={s.howCardTitle}>Déposez votre CV</div>
                <div style={s.howDesc}>Importez votre CV PDF.</div>
            </div>
            <div style={s.howCard}>
                <div style={s.howStep}>03</div>
                <div style={s.howIcon}>✅</div>
                <div style={s.howCardTitle}>Conditions requises</div>
                <div style={s.howDesc}>CV à jour et disponible pour un stage.</div>
            </div>
        </div>
    </div>
) : null}

<div style={s.hero}>
    <div style={s.badge}>
        PLATEFORME IA DE RECRUTEMENT
    </div>
    <h1 style={s.title}>
        Trouvez votre stage idéal
        <br />
        <span style={s.accent}>
            grâce à l'intelligence artificielle
        </span>
    </h1>
    <p style={s.desc}>
        Déposez votre CV en PDF et obtenez un score.
    </p>
    <div style={s.searchBox}>
        <div style={s.searchField}>
            <span style={s.searchLabel}>
                POSTE / ENTREPRISE
            </span>
            <input style={s.searchInput} placeholder="entre votre filière" value={search}
                onChange={(e) => setSearch(e.target.value)}/>
        </div>
        <div style={s.searchDivider}></div>
        <div style={s.searchField}>
            <span style={s.searchLabel}>
                VILLE
            </span>
            <input style={s.searchInput} placeholder="entre votre ville" value={ville}
                onChange={(e) => setVille(e.target.value)}/>
        </div>
        <button style={s.searchBtn} onClick={handleSearch}> 🔍 Rechercher </button>
    </div>
    <div style={s.actions}>
        <Link href={route('register')}style={s.btnPrimary}>
            Commencer gratuitement →
        </Link>
        <button style={s.btnSecondary} onClick={() => setShowStages(true)}>
            Voir les offres
        </button>
    </div>
</div>

            {searched ? (
    <div style={s.section} id="results">
        <h2 style={s.sectionTitle}>
            {results.length > 0 ? `${results.length} offre(s) trouvée(s)`: 'Aucune offre trouvée'}
        </h2>
        <div style={s.stagesGrid}>
            {results.map((stage) => (
                <div key={stage.id} style={s.stageCard}>
                    <div style={s.stageHeader}>
                        <div style={s.stageIconBox}> 💼 </div>
                        <div>
                            <div style={s.stageTitre}>{stage.titre}</div>
                            <div style={s.stageEntreprise}> {stage.entreprise}</div>
                        </div>
                    </div>
                    <p style={s.stageDesc}>{stage.description}</p>
                    <div style={s.stageTags}>
                        {stage.competences_requises ?.split(',').map((c, i) => (
                                <span key={i} style={s.skillTag}>{c}</span> ))}
                    </div>
                    <div style={s.stageFooter}>
                        <span style={s.stageVille}> 📍 {stage.ville} </span>
                        <Link  href={route('register')} style={s.stageBtn} >  Postuler → </Link>
                    </div>
                </div>
            ))}
        </div>
    </div>
) : null}

<div style={s.statsBar}>
    <div style={s.statCard}>
        <div style={s.statNum}> {stages.length} </div>
        <div style={s.statLabel}>  Offres de stage disponibles </div>
    </div>
    <div style={s.statCard}>
        <div style={s.statNum}>100%</div>
        <div style={s.statLabel}>  Analyse par IA  </div>
    </div>
    <div style={s.statCard}>
        <div style={s.statNum}> 30s</div>
        <div style={s.statLabel}>  Pour générer une lettre   </div>
    </div>
    <div style={s.statCard}>
        <div style={s.statNum}>  Gratuit </div>
        <div style={s.statLabel}>  Accès complet  </div>
    </div>
</div>
<div style={s.cta}>
    <h2 style={s.ctaTitle}>Prêt à trouver votre stage ? </h2>
    <p style={s.ctaSub}>
        Rejoignez la plateforme et boostez votre candidature avec l'IA.
    </p>
    <Link href={route('register')} style={{...s.btnWhite, fontSize: 16, padding: '14px 32px'}} >
        Créer mon compte →
    </Link>
</div>

<footer style={s.footer}>
    <div style={s.footerLeft}>
        <span style={s.footerBrand}>⚡ Stages </span>
        <span style={s.footerDesc}>
            Plateforme de recrutement propulsée par l'IA
        </span>
    </div>
    <div style={s.footerLinks}>
        <Link href={route('register')} style={s.footerLink}> S'inscrire </Link>
        <Link  href={route('login')} style={s.footerLink}>Se connecter</Link>
        <button style={s.footerLink} onClick={() => setShowStages(true)} >
            Voir les stages ({stages.length})
        </button>
    </div>
    <span style={{color: '#37474f',fontSize: 12}}>
        © 2026 — Tous droits réservés
    </span>
</footer>
        </div>
    );
}

const s = {
    page:         { minHeight: '100vh', background: '#f3f6f9', fontFamily: "'Segoe UI', system-ui, sans-serif" },
    nav:          { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 60px', background: '#0a2540', position: 'sticky', top: 0, zIndex: 100 },
    brand:        { display: 'flex', alignItems: 'center', gap: 10 },
    brandIcon:    { fontSize: 20, width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    brandName:    { fontSize: 18, fontWeight: 700, color: '#fff' },
    navLinks:     { display: 'flex', alignItems: 'center', gap: 10 },
    navLink:      { background: 'none', border: 'none', fontSize: 14, color: '#90a4ae', cursor: 'pointer', fontWeight: 500, padding: '8px 12px', borderRadius: 8 },
    btnPrimary:   { padding: '9px 20px', background: '#0073b1', color: '#fff', borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: 'none', border: 'none', cursor: 'pointer' },
    btnSecondary: { padding: '9px 20px', background: '#fff', color: '#0a2540', border: '1.5px solid #e2e8f0', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', textDecoration: 'none' },
    btnEntreprise:{ padding: '9px 20px', background: 'transparent', border: '1px solid #4fc3f7', color: '#4fc3f7', borderRadius: 8, fontSize: 14, cursor: 'pointer', textDecoration: 'none' },
    btnWhite:     { padding: '9px 20px', background: '#fff', color: '#0a2540', borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: 'none', border: 'none', cursor: 'pointer', display: 'inline-block' },
    dropdown:     { background: '#fff', borderBottom: '1px solid #e8edf2', padding: '24px 60px', boxShadow: '0 4px 20px rgba(0,0,0,.06)', zIndex: 90, position: 'relative' },
    dropTitle:    { fontSize: 15, fontWeight: 700, color: '#0a2540', marginBottom: 16 },
    dropGrid:     { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 },
    dropCard:     { background: '#f3f6f9', border: '1px solid #e8edf2', borderRadius: 10, padding: 16 },
    dropCardTitle:{ fontSize: 14, fontWeight: 700, color: '#0a2540', marginBottom: 4 },
    dropCardSub:  { fontSize: 12, color: '#546e7a' },
    dropCardSkills:{ fontSize: 11, color: '#90a4ae', marginTop: 6, lineHeight: 1.5 },
    dropCardBtn:  { display: 'inline-block', marginTop: 10, padding: '6px 14px', background: '#0073b1', color: '#fff', borderRadius: 6, fontSize: 12, fontWeight: 600, textDecoration: 'none' },
    howGrid:      { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 },
    howCard:      { background: '#f3f6f9', borderRadius: 12, padding: 16, textAlign: 'center' },
    howStep:      { fontSize: 11, fontWeight: 800, color: '#0073b1', letterSpacing: 2, marginBottom: 8 },
    howIcon:      { fontSize: 26, marginBottom: 8 },
    howCardTitle: { fontSize: 14, fontWeight: 700, color: '#0a2540', marginBottom: 6 },
    howDesc:      { fontSize: 12, color: '#546e7a', lineHeight: 1.6 },
    hero:         { textAlign: 'center', padding: '72px 60px 56px', maxWidth: 780, margin: '0 auto' },
    badge:        { display: 'inline-block', background: '#e3f2fd', color: '#0073b1', fontSize: 11, fontWeight: 700, letterSpacing: 1, padding: '5px 14px', borderRadius: 20, marginBottom: 20 },
    title:        { fontSize: 44, fontWeight: 800, color: '#0a2540', lineHeight: 1.2, margin: '0 0 20px 0' },
    accent:       { color: '#0073b1' },
    desc:         { fontSize: 16, color: '#546e7a', lineHeight: 1.7, maxWidth: 580, margin: '0 auto 32px' },
    actions:      { display: 'flex', gap: 14, justifyContent: 'center', marginBottom: 36 },
    heroStats:    { display: 'flex', justifyContent: 'center', gap: 40, marginTop: 36, paddingTop: 32, borderTop: '1px solid #e8edf2' },
    heroStat:     { display: 'flex', flexDirection: 'column', alignItems: 'center' },
    heroStatN:    { fontSize: 24, fontWeight: 800, color: '#0073b1' },
    heroStatL:    { fontSize: 12, color: '#90a4ae', marginTop: 2 },
    searchBox:    { background: '#fff', borderRadius: 14, padding: '7px 7px 7px 18px', display: 'flex', alignItems: 'center', maxWidth: 620, margin: '0 auto 28px', boxShadow: '0 4px 24px rgba(0,0,0,0.10)', border: '1px solid #e8edf2' },
    searchField:  { flex: 1, textAlign: 'left', padding: '4px 10px' },
    searchLabel:  { display: 'block', fontSize: 9, color: '#546e7a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
    searchInput:  { border: 'none', outline: 'none', fontSize: 14, color: '#0a2540', width: '100%', background: 'transparent' },
    searchDivider:{ width: 1, height: 36, background: '#e8edf2', flexShrink: 0 },
    searchBtn:    { background: '#0073b1', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 20px', fontSize: 14, fontWeight: 700, cursor: 'pointer', flexShrink: 0 },
    section:      { padding: '48px 60px', maxWidth: 1100, margin: '0 auto' },
    sectionTitle: { fontSize: 22, fontWeight: 700, color: '#0a2540', textAlign: 'center', marginBottom: 28 },
    stagesGrid:   { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 },
    stageCard:    { background: '#fff', border: '1px solid #e8edf2', borderRadius: 14, padding: 20 },
    stageHeader:  { display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 12 },
    stageIconBox: { width: 42, height: 42, background: '#e3f2fd', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 },
    stageTitre:   { fontSize: 15, fontWeight: 700, color: '#0a2540' },
    stageEntreprise: { fontSize: 13, color: '#546e7a', marginTop: 2 },
    stageDesc:    { fontSize: 13, color: '#546e7a', lineHeight: 1.6, marginBottom: 12 },
    stageTags:    { display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 },
    skillTag:     { background: '#e3f2fd', color: '#0073b1', fontSize: 11, padding: '3px 8px', borderRadius: 20, fontWeight: 600 },
    stageFooter:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    stageVille:   { fontSize: 12, color: '#90a4ae' },
    stageBtn:     { background: '#0073b1', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', textDecoration: 'none' },
    statsBar:     { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', background: '#0a2540', padding: '36px 60px' },
    statCard:     { textAlign: 'center', padding: 18 },
    statNum:      { fontSize: 30, fontWeight: 800, color: '#4fc3f7', marginBottom: 5 },
    statLabel:    { fontSize: 12, color: '#90a4ae' },
    steps:        { padding: '52px 60px', maxWidth: 1100, margin: '0 auto' },
    stepsTitle:   { fontSize: 26, fontWeight: 700, color: '#0a2540', textAlign: 'center', marginBottom: 32 },
    stepsGrid:    { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18 },
    stepCard:     { background: '#fff', border: '1px solid #e8edf2', borderRadius: 14, padding: '24px 20px', textAlign: 'center' },
    stepN:        { fontSize: 11, fontWeight: 800, color: '#0073b1', letterSpacing: 1, marginBottom: 10 },
    stepT:        { fontSize: 14, fontWeight: 700, color: '#0a2540', marginBottom: 6 },
    stepD:        { fontSize: 12, color: '#546e7a', lineHeight: 1.6 },
    cta:          { background: 'linear-gradient(135deg, #0a2540, #0073b1)', padding: '56px 60px', textAlign: 'center', color: '#fff' },
    ctaTitle:     { fontSize: 28, fontWeight: 700, margin: '0 0 10px 0' },
    ctaSub:       { fontSize: 15, opacity: 0.85, marginBottom: 28 },
    footer:       { padding: '28px 60px 16px', background: '#060f1a', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, borderTop: '1px solid #1a2a3a' },
    footerLeft:   { display: 'flex', flexDirection: 'column', gap: 4 },
    footerBrand:  { fontSize: 16, fontWeight: 700, color: '#fff' },
    footerDesc:   { fontSize: 12, color: '#546e7a' },
    footerLinks:  { display: 'flex', gap: 8, flexWrap: 'wrap' },
    footerLink:   { background: 'rgba(255,255,255,0.08)', border: 'none', color: '#90a4ae', fontSize: 13, padding: '8px 14px', borderRadius: 8, cursor: 'pointer', textDecoration: 'none' },
};