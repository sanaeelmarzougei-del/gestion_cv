import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

function sc(v){
    if (v >= 70) {
        return '#2e7d32';
    } else if (v >= 40) {
        return '#f57f17';
    } else {
        return '#c62828';
    }
};

function bg(v){
    if (v >= 70) {
        return '#e8f5e9';
    } else if (v >= 40) {
        return '#fff8e1';
    } else {
        return '#fce4ec';
    }
};

function lbl(v){
    if (v >= 70) {
        return 'Excellent';
    } else if (v >= 40) {
        return 'Moyen';
    } else {
        return 'Faible';
    }
};
export default function Matching({ candidatures }) {
    const [loading, setLoading] = useState(null);
    function calculate(id) {
        setLoading(id);
        router.post( route('matching.calculate', id),{},
            {preserveScroll: true,
                onFinish: function () {
                    setLoading(null);},});
    }
    return (
    <AuthenticatedLayout header={<h2 style={s.title}>🎯 Correspondance IA </h2>} >
        <Head title="Correspondance" />
        <p style={s.sub}> L'IA analyse la compatibilité entre votre profil et les offres </p>
        {candidatures.length === 0 ? (
            <div style={s.empty}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎯</div>
                <div style={s.emptyTitle}> Aucune candidature à analyser</div>
                <div style={s.emptySub}> Déposez d'abord un CV </div>
                <Link href={route('cv.index')}style={s.btn}>Déposer un CV →</Link>
            </div>
        ) : (
            <div style={s.list}>
                {candidatures.map((c) => (
                    <div key={c.id} style={s.card}>
                        <div style={s.top}>
                            <div style={s.jobIcon}>💼</div>
                            <div style={{ flex: 1 }}>
                                <div style={s.jobTitle}> {c.stage?.titre}</div>
                                <div style={s.jobSub}> {c.stage?.entreprise} · {c.stage?.ville}</div>
                    {c.matching_raisons ? (<div style={s.raisons}>💡 {c.matching_raisons}</div>) : null}</div>
                            <div style={s.scoreBox}>
                                <div style={{...s.scoreBig,color: sc(c.matching_score)}}>{c.matching_score}%</div>
                                <div style={{...s.scorePill,background: bg(c.matching_score),color: sc(c.matching_score)}}>{lbl(c.matching_score)}</div>
                            </div>
                        </div>
                        <div style={s.bar}>
                            <div style={{...s.barFill,width: `${c.matching_score}%`,background: sc(c.matching_score)}}/>
                        </div>
                        <div style={s.bottom}>
                            <div style={s.date}>Candidature du{new Date(c.created_at).toLocaleDateString('fr-FR')}</div>
                            <button style={{ ...s.calcBtn, opacity: loading === c.id ? 0.7 : 1 }} onClick={() => calculate(c.id)} disabled={loading === c.id}>
                                {loading === c.id ? '⏳ Calcul...' : c.matching_score > 0 ? '🔄 Recalculer' : '🚀 Calculer le score'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}
    </AuthenticatedLayout>
);
}

const s = {
    title:     {fontSize:22, fontWeight:700, color:'#0a2540', margin:0},
    sub:       {fontSize:14, color:'#546e7a', marginTop:4, marginBottom:20},
    empty:     {textAlign:'center', padding:60, background:'#fff', borderRadius:12, border:'1px solid #e8edf2'},
    emptyTitle:{fontSize:18, fontWeight:600, color:'#0a2540', marginBottom:6},
    emptySub:  {fontSize:14, color:'#546e7a', marginBottom:20},
    btn:       {padding:'10px 22px', background:'#0073b1', color:'#fff', borderRadius:8, fontSize:14, fontWeight:600, textDecoration:'none', display:'inline-block'},
    list:      {display:'flex', flexDirection:'column', gap:16},
    card:      {background:'#fff', border:'1px solid #e8edf2', borderRadius:12, padding:22},
    top:       {display:'flex', alignItems:'flex-start', gap:14, marginBottom:16},
    jobIcon:   {width:48, height:48, background:'#f3f6f9', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22, flexShrink:0},
    jobTitle:  {fontSize:17, fontWeight:700, color:'#0a2540'},
    jobSub:    {fontSize:13, color:'#546e7a', marginTop:3},
    raisons:   {fontSize:13, color:'#546e7a', marginTop:8, lineHeight:1.6, maxWidth:500},
    scoreBox:  {textAlign:'center', flexShrink:0},
    scoreBig:  {fontSize:36, fontWeight:700, lineHeight:1},
    scorePill: {display:'inline-block', padding:'3px 10px', borderRadius:20, fontSize:11, fontWeight:600, marginTop:6},
    bar:       {height:6, background:'#f3f6f9', borderRadius:6, overflow:'hidden', marginBottom:16},
    barFill:   {height:'100%', borderRadius:6, transition:'width .8s'},
    bottom:    {display:'flex', justifyContent:'space-between', alignItems:'center'},
    date:      {fontSize:12, color:'#90a4ae'},
    calcBtn:   {padding:'9px 20px', background:'#0073b1', color:'#fff', border:'none', borderRadius:8, fontSize:13, fontWeight:600, cursor:'pointer'},
};