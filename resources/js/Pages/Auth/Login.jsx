import { Head, Link, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({ email:'', password:'', remember:false });
    const submit = e => { e.preventDefault(); post(route('login'), { onFinish: () => reset('password') }); };
    return (
        <GuestLayout>
            <Head title="Connexion" />
            <div style={s.header}><h2 style={s.title}>Bonjour 🙋‍♂️</h2><p style={s.sub}>Connectez-vous à votre espace</p></div>
            {status && <div style={s.statusMsg}>{status}</div>}
            <form onSubmit={submit} style={s.form}>
                <div style={s.field}>
                    <label style={s.label}>Email</label>
                    <input style={{...s.input,...(errors.email?s.inputErr:{})}} type="email" value={data.email}
                        onChange={e=>setData('email',e.target.value)} placeholder="vous@example.com" autoComplete="username" />
                    {errors.email && <p style={s.error}>{errors.email}</p>}
                </div>
                <div style={s.field}>
                    <label style={s.label}>Mot de passe</label>
                    <input style={{...s.input,...(errors.password?s.inputErr:{})}} type="password" value={data.password}
                        onChange={e=>setData('password',e.target.value)} placeholder="••••••••" autoComplete="current-password" />
                    {errors.password && <p style={s.error}>{errors.password}</p>}
                </div>
                <div style={s.row}>
                    <label style={s.checkLabel}><input type="checkbox" checked={data.remember} onChange={e=>setData('remember',e.target.checked)} style={{marginRight:6}} />Se souvenir</label>
                    {canResetPassword && <Link href={route('password.request')} style={s.forgotLink}>Mot de passe oublié ?</Link>}
                </div>
                <button style={{...s.btn,opacity:processing?.7:1}} disabled={processing}>{processing?'Connexion...':'Se connecter →'}</button>
                <p style={s.footer}>Pas de compte ? <Link href={route('register')} style={s.link}>S'inscrire</Link></p>
            </form>
        </GuestLayout>
    );
}

const s = {
    header:{marginBottom:28}, title:{fontSize:24,fontWeight:700,color:'#0a2540',margin:0}, sub:{fontSize:14,color:'#546e7a',marginTop:6},
    statusMsg:{background:'#e8f5e9',border:'1px solid #a5d6a7',borderRadius:8,padding:'10px 14px',color:'#2e7d32',fontSize:13,marginBottom:16},
    form:{display:'flex',flexDirection:'column',gap:16}, field:{display:'flex',flexDirection:'column',gap:6},
    label:{fontSize:13,fontWeight:600,color:'#1a2a3a'}, input:{padding:'11px 14px',border:'1.5px solid #e2e8f0',borderRadius:8,fontSize:14,color:'#1a2a3a',outline:'none',background:'#fafbfc'},
    inputErr:{borderColor:'#e53e3e'}, error:{fontSize:12,color:'#e53e3e',margin:0},
    row:{display:'flex',justifyContent:'space-between',alignItems:'center'}, checkLabel:{fontSize:13,color:'#546e7a',display:'flex',alignItems:'center',cursor:'pointer'},
    forgotLink:{fontSize:13,color:'#0073b1',textDecoration:'none',fontWeight:500},
    btn:{padding:12,background:'linear-gradient(135deg,#0073b1,#00a0dc)',color:'#fff',border:'none',borderRadius:8,fontSize:15,fontWeight:600,cursor:'pointer',marginTop:4},
    footer:{textAlign:'center',fontSize:13,color:'#546e7a',margin:0}, link:{color:'#0073b1',textDecoration:'none',fontWeight:600},
};