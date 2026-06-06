import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
//score
const sc = (v) => {
    switch (true) {
        case v >= 70:
            return '#2e7d32';

        case v >= 40:
             return '#f57f17'; 

        default:
            return '#c62828';
    }
};
const bg = (v) => {
    if (v >= 70) {
        return '#e8f5e9'; 
    } 
    else if (v >= 40) {
        return '#fff8e1'; 
    } 
    else {
        return '#fce4ec'; 
    }
};
export default function Dashboard({ auth, stats, recent }) {
    return (
        <AuthenticatedLayout header={<h2 style={s.title}>{auth.user.name.split(' ')[0]}</h2>}>
        <Head title="Dashboard" />
        <div style={s.welcome}>
            <div style={s.welcomeL}>
            <span style={{fontSize:34}}>👋</span>
             <div>
                <div style={s.welcomeName}>Bonjour, {auth.user.name.split(' ')[0]} !</div>
<div style={s.welcomeSub}>Voici un résumé de votre activité.</div>
                    </div>
                </div>
                <Link href={route('cv.index')} style={s.btn}>+ Déposer un CV</Link>
            </div>
            <div style={s.statsGrid}>
                {[
                    {icon:'📄', label:'Candidatures', value:stats.candidatures, color:'#0073b1', sub:'total'},
                    {icon:'🎯', label:'Meilleur score', value:stats.best_score+'%', color:'#2e7d32', sub:'matching'},
                    {icon:'✉️', label:'Lettres', value:stats.lettres, color:'#f5a623', sub:'générées'},
                    {icon:'🏢', label:'Offres', value:stats.stages, color:'#7b1fa2', sub:'disponibles'},
                ].map(c => (
                    <div key={c.label} style={{...s.statCard, borderTopColor:c.color}}>
                        <div style={{fontSize:22, marginBottom:8}}>{c.icon}</div>
                        <div style={s.statLabel}>{c.label}</div>
                        <div style={{...s.statValue, color:c.color}}>{c.value}</div>
                        <div style={s.statSub}>{c.sub}</div>
                    </div>
                ))}
            </div>
            <div style={s.row}>
             <div style={s.card}>
                  <div style={s.cardHead}>
                <span style={s.cardTitle}>Candidatures récentes</span>
                    <Link href={route('matching.index')} style={s.seeAll}>Voir tout →</Link>
                    </div>
                    {recent.length === 0 ? (
                        <div style={s.empty}>
                     <div style={{fontSize:36, marginBottom:8}}>📋</div>
                     <div style={{color:'#546e7a', fontSize:14}}>Aucune candidature</div>
                    <Link href={route('cv.index')} style={{...s.btn, marginTop:12, fontSize:13}}>Déposer un CV</Link>
                        </div>
                    ) : recent.map(c => (
                        <div key={c.id} style={s.candRow}>
                            <div style={s.candIcon}>💼</div>
                            <div style={{flex:1}}>
                                <div style={s.candTitle}>{c.stage?.titre}</div>
                                <div style={s.candSub}>{c.stage?.entreprise} — {c.stage?.ville}</div>
                                <div style={s.bar}><div style={{...s.barFill, width:`${c.matching_score}%`, background:sc(c.matching_score)}} /></div>
                            </div>
                            <div style={{...s.pill, background:bg(c.matching_score), color:sc(c.matching_score)}}>{c.matching_score}%</div>
                        </div>
                    ))}
                </div>
                <div style={s.card}>
                    <div style={s.cardHead}><span style={s.cardTitle}>Actions rapides</span></div>
                    <div style={s.actGrid}>
                        {[
                            {icon:'📄', label:'Déposer un CV',to:'cv.index'},
                            {icon:'🎯', label:'Voir les scores',to:'matching.index'},
                            {icon:'✉️', label:'Générer une lettre',to:'lettres.index'},
                            {icon:'💬', label:'Assistant IA',to:'chatbot.index'},
                        ].map(a => (
                            <Link key={a.to} href={route(a.to)} style={s.actBtn}>
                                <div style={{fontSize:26, marginBottom:8}}>{a.icon}</div>
                                <div style={s.actLabel}>{a.label}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
const s = {
    title:      {fontSize:22, fontWeight:700, color:'#0a2540', margin:0},
    welcome:    {background:'linear-gradient(135deg,#0a2540,#0073b1)', borderRadius:14, padding:'22px 28px', marginBottom:22, display:'flex', justifyContent:'space-between', alignItems:'center', color:'#fff'},
    welcomeL:   {display:'flex', alignItems:'center', gap:16},
    welcomeName:{fontSize:20, fontWeight:700, marginBottom:4},
    welcomeSub: {fontSize:13, opacity:.8},
    btn:        {padding:'10px 20px', background:'#0073b1', color:'#fff', border:'none', borderRadius:8, fontSize:14, fontWeight:600, cursor:'pointer', textDecoration:'none', display:'inline-block'},
    statsGrid:  {display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:22},
    statCard:   {background:'#fff', border:'1px solid #e8edf2', borderRadius:12, padding:20, borderTop:'4px solid'},
    statLabel:  {fontSize:11, color:'#546e7a', fontWeight:700, textTransform:'uppercase', letterSpacing:.5},
    statValue:  {fontSize:30, fontWeight:700, marginTop:4, lineHeight:1},
    statSub:    {fontSize:12, color:'#90a4ae', marginTop:4},
    row:        {display:'grid', gridTemplateColumns:'1fr 1fr', gap:20},
    card:       {background:'#fff', border:'1px solid #e8edf2', borderRadius:12, padding:22},
    cardHead:   {display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16},
    cardTitle:  {fontSize:15, fontWeight:700, color:'#0a2540'},
    seeAll:     {fontSize:13, color:'#0073b1', textDecoration:'none', fontWeight:500},
    empty:      {textAlign:'center', padding:'24px 0'},
    candRow:    {display:'flex', alignItems:'center', gap:12, padding:'11px 0', borderBottom:'1px solid #f3f6f9'},
    candIcon:   {width:40, height:40, background:'#f3f6f9', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0},
    candTitle:  {fontSize:14, fontWeight:600, color:'#0a2540'},
    candSub:    {fontSize:12, color:'#546e7a', marginTop:2},
    bar:        {height:4, background:'#e8edf2', borderRadius:4, marginTop:6, overflow:'hidden'},
    barFill:    {height:'100%', borderRadius:4, transition:'width .6s'},
    pill:       {padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:700, flexShrink:0},
    actGrid:    {display:'grid', gridTemplateColumns:'1fr 1fr', gap:12},
    actBtn:     {padding:18, background:'#f3f6f9', border:'1px solid #e8edf2', borderRadius:12, textAlign:'center', textDecoration:'none', display:'block'},
    actLabel:   {fontSize:13, fontWeight:600, color:'#0a2540'},
};