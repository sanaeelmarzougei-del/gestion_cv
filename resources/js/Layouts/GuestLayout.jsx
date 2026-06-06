export default function GuestLayout({ children }) {
    return (
        <div style={s.root}>
            <div style={s.left}>
                <div style={s.brand}>
                <div style={s.brandIcon}>⚡</div>
                <span style={s.brandName}>Stages</span>
                </div>
            <h1 style={s.headline}>Trouvez votre stage idéal grâce à l'IA</h1>
            <p style={s.desc}>Upload PDF · Score matching · Lettres générées automatiquement</p>
            <div style={s.features}>
            {['📄 Analyse PDF automatique','🎯 Score de matching IA','✉️ Lettres générées','💬 Assistant IA dédié'].map(f => (
                <div key={f} style={s.feat}>✓ {f}</div>))}
                </div>
            </div>
            <div style={s.right}>
                <div style={s.card}>{children}</div>
            </div>
        </div>
    );
}
//css
const s = {
    root:      { display:'flex', minHeight:'100vh', fontFamily:"'Segoe UI',system-ui,sans-serif" },
    left:      { flex:1, background:'linear-gradient(155deg,#0a2540,#0073b1)', display:'flex', flexDirection:'column', justifyContent:'center', padding:'60px', color:'#fff' },
    brand:     { display:'flex', alignItems:'center', gap:12, marginBottom:48 },
    brandIcon: { fontSize:22, width:42, height:42, background:'rgba(0,160,220,.25)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' },
    brandName: { fontSize:22, fontWeight:800 },
    headline:  { fontSize:32, fontWeight:800, lineHeight:1.2, margin:'0 0 16px 0' },
    desc:      { fontSize:15, opacity:.75, lineHeight:1.7, marginBottom:32 },
    features:  { display:'flex', flexDirection:'column', gap:12 },
    feat:      { fontSize:14, opacity:.85 },
    right:     { width:480, display:'flex', alignItems:'center', justifyContent:'center', background:'#f3f6f9', padding:40 },
    card:      { background:'#fff', borderRadius:16, padding:40, width:'100%', boxShadow:'0 8px 40px rgba(0,0,0,.1)' },
};
