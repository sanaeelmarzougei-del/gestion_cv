import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({ name:'', email:'', password:'', password_confirmation:'' });
    const submit = e => { e.preventDefault(); post(route('register'), { onFinish: () => reset('password','password_confirmation') }); };

    return (
        <GuestLayout>
            <Head title="Créer un compte" />
            <div style={s.header}><h2 style={s.title}>Créer un compte ✨</h2><p style={s.sub}>Rejoignez CV Matcher IA</p></div>
            <form onSubmit={submit} style={s.form}>
                <div style={s.field}>
                    <label style={s.label}>Nom complet</label>
                    <input style={{...s.input,...(errors.name?s.inputErr:{})}} type="text" value={data.name}
                        onChange={e=>setData('name',e.target.value)} placeholder="entre votre nom" autoComplete="name" required />
                    {errors.name && <p style={s.error}>{errors.name}</p>}
                </div>
                <div style={s.field}>
                    <label style={s.label}>Email</label>
                    <input style={{...s.input,...(errors.email?s.inputErr:{})}} type="email" value={data.email}
                        onChange={e=>setData('email',e.target.value)} placeholder="vous@example.com" autoComplete="username" required />
                    {errors.email && <p style={s.error}>{errors.email}</p>}
                </div>
                <div style={s.twoCol}>
                    <div style={s.field}>
                        <label style={s.label}>Mot de passe</label>
                        <input style={{...s.input,...(errors.password?s.inputErr:{})}} type="password" value={data.password}
                            onChange={e=>setData('password',e.target.value)} placeholder="••••••••" autoComplete="new-password" required />
                        {errors.password && <p style={s.error}>{errors.password}</p>}
                    </div>
                    <div style={s.field}>
                        <label style={s.label}>Confirmation</label>
                        <input style={s.input} type="password" value={data.password_confirmation}
                            onChange={e=>setData('password_confirmation',e.target.value)} placeholder="••••••••" autoComplete="new-password" required />
                    </div>
                </div>
                <button style={{...s.btn,opacity:processing?.7:1}} disabled={processing}>{processing?'Création...':'Créer mon compte →'}</button>
                <p style={s.footer}>Déjà inscrit ? <Link href={route('login')} style={s.link}>Se connecter</Link></p>
            </form>
        </GuestLayout>
    );
}

const s = {
    header:{marginBottom:28}, title:{fontSize:24,fontWeight:700,color:'#0a2540',margin:0}, sub:{fontSize:14,color:'#546e7a',marginTop:6},
    form:{display:'flex',flexDirection:'column',gap:16}, twoCol:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12},
    field:{display:'flex',flexDirection:'column',gap:6}, label:{fontSize:13,fontWeight:600,color:'#1a2a3a'},
    input:{padding:'11px 14px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:14,color:'#1a2a3a',outline:'none',background:'#fafbfc'},
    inputErr:{borderColor:'#e53e3e'}, error:{fontSize:12,color:'#e53e3e',margin:0},
    btn:{padding:12,background:'linear-gradient(135deg,#0073b1,#00a0dc)',color:'#fff',border:'none',borderRadius:8,fontSize:15,fontWeight:600,cursor:'pointer',marginTop:4},
    footer:{textAlign:'center',fontSize:13,color:'#546e7a',margin:0}, link:{color:'#0073b1',textDecoration:'none',fontWeight:600},
};
