import { Link, usePage } from '@inertiajs/react';

const NAV = [
    { name: 'dashboard',      icon: '⊞', label: 'Tableau de bord' },
    { name: 'cv.index',       icon: '📄', label: 'Déposer un CV'   },
    { name: 'matching.index', icon: '🎯', label: 'Correspondance'  },
    { name: 'lettres.index',  icon: '✉️', label: 'Lettres'         },
    { name: 'chatbot.index',  icon: '💬', label: 'Assistant IA'    },
];

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const user     = auth.user;
    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
    const path     = window.location.pathname;

    return (
        <div style={s.root}>
            <aside style={s.sidebar}>
                <div style={s.logo}>
                    <div style={s.logoIcon}>⚡</div>
                    <div>
                        <div style={s.logoText}>Stages</div>
                        <div style={s.logoSub}>Plateforme IA</div>
                    </div>
                </div>

                <nav style={s.nav}>
                    {NAV.map(item => {
                        const href   = route(item.name);
                        const active = path === new URL(href, location.origin).pathname;
                        return (
                            <Link key={item.name} href={href}
                                style={{ ...s.navItem, ...(active ? s.navActive : {}) }}>
                                <span style={s.navIcon}>{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div style={s.bottom}>
                    <Link href={route('profile.edit')}
                        style={{ ...s.navItem, ...(path.startsWith('/profile') ? s.navActive : {}), marginBottom:10 }}>
                        <span style={s.navIcon}>👤</span>Mon profil
                    </Link>
                    <div style={s.userRow}>
                        <div style={s.avatar}>{initials}</div>
                        <div>
                            <div style={s.userName}>{user.name}</div>
                            <div style={s.userEmail}>{user.email}</div>
                        </div>
                    </div>
                    <Link href={route('logout')} method="post" as="button" style={s.logoutBtn}>
                        Déconnexion
                    </Link>
                </div>
            </aside>

            <main style={s.main}>
                {header && <div style={s.header}>{header}</div>}
                {children}
            </main>
        </div>
    );
}

const s = {
    root:      { display:'flex', minHeight:'100vh', background:'#f3f6f9', fontFamily:"'Segoe UI',system-ui,sans-serif" },
    sidebar:   { width:248, background:'#0a2540', display:'flex', flexDirection:'column', position:'fixed', inset:'0 auto 0 0', zIndex:100 },
    logo:      { padding:'22px 20px', borderBottom:'1px solid rgba(255,255,255,.08)', display:'flex', alignItems:'center', gap:12 },
    logoIcon:  { fontSize:22, width:38, height:38, background:'rgba(0,160,220,.2)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' },
    logoText:  { color:'#fff', fontSize:17, fontWeight:700 },
    logoSub:   { color:'#00a0dc', fontSize:10, marginTop:2 },
    nav:       { flex:1, padding:'12px 0' },
    navItem:   { display:'flex', alignItems:'center', gap:10, padding:'11px 20px', color:'rgba(255,255,255,.6)', fontSize:13.5, textDecoration:'none', borderLeft:'3px solid transparent', transition:'all .15s' },
    navActive: { color:'#fff', background:'rgba(0,160,220,.15)', borderLeftColor:'#00a0dc' },
    navIcon:   { width:20, textAlign:'center', flexShrink:0 },
    bottom:    { padding:'14px 16px', borderTop:'1px solid rgba(255,255,255,.08)' },
    userRow:   { display:'flex', alignItems:'center', gap:10, margin:'10px 4px' },
    avatar:    { width:36, height:36, background:'linear-gradient(135deg,#0073b1,#00a0dc)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:12, flexShrink:0 },
    userName:  { color:'#fff', fontSize:12, fontWeight:600 },
    userEmail: { color:'#607d8b', fontSize:10 },
    logoutBtn: { width:'100%', padding:8, background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.1)', borderRadius:8, color:'rgba(255,255,255,.55)', fontSize:12, cursor:'pointer', textAlign:'center', textDecoration:'none', display:'block' },
    main:      { marginLeft:248, flex:1, padding:'28px 32px', minHeight:'100vh' },
    header:    { marginBottom:20 },
};
