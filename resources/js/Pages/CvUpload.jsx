import { Head, useForm, usePage, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function CvUpload({ stages, candidatures }) {
       const page = usePage();
    const flash = page.props.flash;
    const form = useForm({ cv: null, stage_id: ''});
    const data = form.data;
    const setData = form.setData;
    const post = form.post;
    const processing = form.processing;
    const errors = form.errors;
    const reset = form.reset;
    function submit(e) {
        e.preventDefault();
        post(route('cv.upload'), { forceFormData: true, onSuccess: () => reset() });
    };
 function sc(value) {
        if (value >= 70) {
            return '#2e7d32';
        } else if (value >= 40) {
            return '#f57f17';
        } else {
            return '#c62828';
        }
    }
    function bg(value) {
        if (value >= 70) {
            return '#e8f5e9';
        } else if (value >= 40) {
            return '#fff8e1';
        } else {
            return '#fce4ec';
        }
    }
    return (
        <AuthenticatedLayout header={<h2 style={s.title}>📄 Déposer un CV</h2>}>
            <Head title="Déposer un CV" />
            <p style={s.sub}>Analysez votre CV avec l'intelligence artificielle</p>
            <div style={s.row}>
                <div style={s.card}>
                    <div style={s.cardTitle}>Nouveau dépôt</div>
                    {flash?.success && <div style={s.ok}>{flash.success}</div>}
                    {errors.cv       && <div style={s.err}>{errors.cv}</div>}
                    {errors.stage_id && <div style={s.err}>{errors.stage_id}</div>}
                    <form onSubmit={submit}>
                        <div style={{...s.drop, ...(data.cv ? s.dropActive : {})}} onClick={() => document.getElementById('cvFile').click()}>
                            <div style={{fontSize:36, marginBottom:8}}>📁</div>
                            <div style={s.dropText}>{data.cv ? data.cv.name : 'Cliquez pour choisir votre CV (PDF)'}</div>
                            <div style={s.dropSub}>PDF uniquement · max 5 Mo</div>
                            <input id="cvFile" type="file" accept=".pdf" style={{display:'none'}} onChange={e => setData('cv', e.target.files[0])} />
                        </div>
                        <div style={s.field}>
                            <label style={s.label}>Offre de stage</label>
                            <select style={{...s.select, ...(errors.stage_id ? s.selectErr : {})}}value={data.stage_id} onChange={e => setData('stage_id', e.target.value)}>
                                <option value="">-- Sélectionner une offre --</option>
                                {stages.map(st => (
                                    <option key={st.id} value={st.id}>{st.titre} — {st.entreprise}</option>
                                ))}
                            </select>
                        </div>
                        <button style={{...s.btn, opacity: processing ? .7 : 1}} disabled={processing}>
                            {processing ? '⏳ Analyse en cours...' : "🚀 Analyser avec l'IA"}
                        </button>
                    </form>
                </div>
                <div style={s.card}>
                    <div style={s.cardTitle}>Mes candidatures ({candidatures.length})</div>
                    {candidatures.length === 0 ? (
                        <div style={s.empty}>
                            <div style={{fontSize:38}}>📋</div>
                            <div style={{color:'#546e7a', fontSize:14, marginTop:8}}>Aucune candidature</div>
                        </div>
                    ) : candidatures.map(c => (
                        <div key={c.id} style={s.candRow}>
                            <div style={s.candIcon}>💼</div>
                            <div style={{flex:1}}>
                                <div style={s.candTitle}>{c.stage?.titre}</div>
                                <div style={s.candSub}>{c.stage?.entreprise}</div>
                                {c.cv_data && <div style={s.analyzed}>👍 Analysé par IA</div>}
                            </div>
                            <div style={s.candRight}>
                                <div style={{...s.pill, background:bg(c.matching_score), color:sc(c.matching_score)}}>
                                    {c.matching_score}%
                                </div>
                                {c.cv_id && (
                                    <Link href={route('cvs.show', { cv: c.cv_id })} style={s.viewBtn}>👁 Voir</Link>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

const s = {
    title:    { fontSize:22, fontWeight:700, color:'#0a2540', margin:0 },
    sub:      { fontSize:14, color:'#546e7a', marginTop:4, marginBottom:20 },
    row:      { display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 },
    card:     { background:'#fff', border:'1px solid #e8edf2', borderRadius:12, padding:24 },
    cardTitle:{ fontSize:15, fontWeight:700, color:'#0a2540', marginBottom:18 },
    ok:       { background:'#e8f5e9', border:'1px solid #a5d6a7', borderRadius:8, padding:'10px 14px', color:'#2e7d32', fontSize:13, marginBottom:14 },
    err:      { background:'#fce4ec', border:'1px solid #f8bbd9', borderRadius:8, padding:'10px 14px', color:'#c62828', fontSize:13, marginBottom:14 },
    drop:     { border:'2px dashed #b0bec5', borderRadius:12, padding:28, textAlign:'center', cursor:'pointer', background:'#f3f6f9', marginBottom:16, transition:'all .2s' },
    dropActive:{ borderColor:'#0073b1', background:'#e3f2fd' },
    dropText: { fontSize:14, color:'#546e7a', fontWeight:500 },
    dropSub:  { fontSize:12, color:'#90a4ae', marginTop:4 },
    field:    { marginBottom:14 },
    label:    { fontSize:13, fontWeight:600, color:'#1a2a3a', display:'block', marginBottom:6 },
    select:   { width:'100%', padding:'10px 14px', border:'1.5px solid #e2e8f0', borderRadius:8, fontSize:14, background:'#f3f6f9', outline:'none' },
    selectErr:{ borderColor:'#e53e3e' },
    btn:      { width:'100%', padding:12, background:'#0073b1', color:'#fff', border:'none', borderRadius:8, fontSize:14, fontWeight:600, cursor:'pointer', marginTop:4 },
    empty:    { textAlign:'center', padding:'28px 0' },
    candRow:  { display:'flex', alignItems:'center', gap:12, padding:'12px 0', borderBottom:'1px solid #f3f6f9' },
    candIcon: { width:40, height:40, background:'#f3f6f9', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0 },
    candTitle:{ fontSize:14, fontWeight:600, color:'#0a2540' },
    candSub:  { fontSize:12, color:'#546e7a', marginTop:2 },
    analyzed: { fontSize:11, color:'#2e7d32', marginTop:3, fontWeight:500 },
    candRight:{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6, flexShrink:0 },
    pill:     { padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:700 },
    viewBtn:  { padding:'5px 12px', background:'#e3f2fd', color:'#0073b1', borderRadius:7, fontSize:12, fontWeight:600, textDecoration:'none', whiteSpace:'nowrap' },
};