import { Head, useForm, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function Lettres({ lettres, candidatures }) {
    const { flash } = usePage().props;
    const [preview, setPreview] = useState(null);
    const { data, setData, post, processing, errors, reset } = useForm({ stage_id: '' });

  function submit (e) {
        e.preventDefault();
        post(route('lettres.generate'), { onSuccess: () => reset() });
    };
    return (
    <AuthenticatedLayout
        header={<h2 style={s.title}>✉️ Lettres de motivation</h2> }>
        <Head title="Lettres" />
        <p style={s.sub}>
            L'IA rédige des lettres professionnelles adaptées à chaque offre
        </p>
        <div style={s.row}>
            <div style={s.card}>
                <div style={s.cardTitle}>Générer une lettre</div>
                {flash?.success ? (<div style={s.ok}> {flash.success}</div>
                ) : null}
                {errors.stage_id ? (
                    <div style={s.err}> {errors.stage_id}</div>
                ) : null}
                <form onSubmit={submit}>
                    <div style={s.field}>
                        <label style={s.label}> Sélectionner une candidature</label>
                        <select style={{...s.select,...(errors.stage_id ? s.selectErr : {})}}value={data.stage_id}onChange={(e) => setData('stage_id', e.target.value)}>
                            <option value=""> -- Choisir -- </option>
                            {candidatures.map((c) => (
                                <option key={c.id} value={c.stage_id}>{c.stage?.titre} {' — '} {c.stage?.entreprise}</option>
                            ))}
                        </select>
                    </div>
                    <div style={s.infoBox}>
                        <div style={{ fontSize: 18, marginBottom: 4}} > 🤖</div>
                        <div style={{fontSize: 12,color: '#1565c0',lineHeight: 1.6}}>
                            L'IA analyse votre CV et rédige une lettre.
                        </div>
                    </div>
                    <button style={{ ...s.btn, opacity: processing ? 0.7 : 1}}disabled={processing}>
                        {processing ? '⏳ Génération...' : '✨ Générer avec l\'IA'}
                    </button>
                </form>
            </div>
            <div style={s.card}>
                <div style={s.cardTitle}> Mes lettres ({lettres.length})</div>
                {lettres.length === 0 ? (
                    <div style={s.empty}>
                        <div style={{ fontSize: 38 }}>✉️</div>
                        <div style={{ color: '#546e7a', fontSize: 14, marginTop: 8}}> Aucune lettre générée</div>
                    </div>
                ) : (
                    lettres.map((l) => (
                        <div key={l.id}style={s.lettreRow}>
                            <div style={s.lettreIcon}>📝</div>
                            <div style={{ flex: 1 }}>
                                <div style={s.lettreName}> {l.stage?.titre} </div>
                      <div style={s.lettreSub}> {l.stage?.entreprise} </div>
                                <div style={s.lettreDate}>{new Date(l.created_at).toLocaleDateString('fr-FR')}</div>
                            </div>
                            <div style={s.btnGroup}>
                                <button style={s.previewBtn} onClick={() => setPreview(l)}>👁 Aperçu</button>
                                <a href={route('lettres.download', l.id)}style={s.dlBtn}>⬇ Télécharger</a>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
        {preview ? (
            <div style={s.overlay} onClick={() => setPreview(null)} >
                <div style={s.modal} onClick={(e) => e.stopPropagation()}>
                    <div style={s.modalHead}>
                        <span style={s.modalTitle}>📝 {preview.stage?.titre}{' — '}{preview.stage?.entreprise} </span>
                        <button style={s.closeBtn}onClick={() => setPreview(null)}> ✕</button>
                    </div>
                    <div style={s.modalBody}>{preview.contenu}</div>
                </div>
            </div>
        ) : null}
    </AuthenticatedLayout>
);
}

const s = {
    title:      {fontSize:22, fontWeight:700, color:'#0a2540', margin:0},
    sub:        {fontSize:14, color:'#546e7a', marginTop:4, marginBottom:20},
    row:        {display:'grid', gridTemplateColumns:'1fr 1fr', gap:20},
    card:       {background:'#fff', border:'1px solid #e8edf2', borderRadius:12, padding:24},
    cardTitle:  {fontSize:15, fontWeight:700, color:'#0a2540', marginBottom:18},
    ok:         {background:'#e8f5e9', border:'1px solid #a5d6a7', borderRadius:8, padding:'10px 14px', color:'#2e7d32', fontSize:13, marginBottom:14},
    err:        {background:'#fce4ec', border:'1px solid #f8bbd9', borderRadius:8, padding:'10px 14px', color:'#c62828', fontSize:13, marginBottom:14},
    field:      {marginBottom:16},
    label:      {fontSize:13, fontWeight:600, color:'#1a2a3a', display:'block', marginBottom:6},
    select:     {width:'100%', padding:'10px 14px', border:'1.5px solid #e2e8f0', borderRadius:8, fontSize:14, background:'#f3f6f9', outline:'none'},
    selectErr:  {borderColor:'#e53e3e'},
    infoBox:    {background:'#e3f2fd', border:'1px solid #90caf9', borderRadius:10, padding:14, marginBottom:16, textAlign:'center'},
    btn:        {width:'100%', padding:12, background:'#0073b1', color:'#fff', border:'none', borderRadius:8, fontSize:14, fontWeight:600, cursor:'pointer'},
    empty:      {textAlign:'center', padding:'28px 0'},
    lettreRow:  {display:'flex', alignItems:'center', gap:12, padding:'11px 0', borderBottom:'1px solid #f3f6f9'},
    lettreIcon: {width:40, height:40, background:'#f3f6f9', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:17, flexShrink:0},
    lettreName: {fontSize:14, fontWeight:600, color:'#0a2540'},
    lettreSub:  {fontSize:12, color:'#546e7a', marginTop:2},
    lettreDate: {fontSize:11, color:'#90a4ae', marginTop:2},
    btnGroup:   {display:'flex', flexDirection:'column', gap:6},
    previewBtn: {padding:'6px 12px', background:'#f3f6f9', border:'1px solid #e8edf2', borderRadius:6, fontSize:12, cursor:'pointer', color:'#0a2540'},
    dlBtn:      {padding:'6px 12px', background:'#0073b1', borderRadius:6, fontSize:12, color:'#fff', textDecoration:'none', textAlign:'center', display:'block'},
    overlay:    {position:'fixed', inset:0, background:'rgba(0,0,0,.5)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999},
    modal:      {background:'#fff', borderRadius:16, width:620, maxHeight:'80vh', display:'flex', flexDirection:'column', overflow:'hidden'},
    modalHead:  {padding:'18px 24px', borderBottom:'1px solid #e8edf2', display:'flex', justifyContent:'space-between', alignItems:'center'},
    modalTitle: {fontSize:14, fontWeight:700, color:'#0a2540'},
    closeBtn:   {background:'none', border:'none', fontSize:18, cursor:'pointer', color:'#546e7a'},
    modalBody:  {padding:24, overflowY:'auto', fontSize:14, color:'#1a2a3a', lineHeight:1.8, whiteSpace:'pre-wrap'},
};