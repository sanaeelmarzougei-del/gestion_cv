// import { useForm } from '@inertiajs/react';
// import { useRef } from 'react';

// export default function UpdatePasswordForm({ className = '' }) {
//     const passwordInput = useRef();
//     const currentPasswordInput = useRef();

//     const {
//         data,
//         setData,
//         errors,
//         put,
//         reset,
//         processing,
//         recentlySuccessful,
//     } = useForm({
//         current_password: '',
//         password: '',
//         password_confirmation: '',
//     });

//     const updatePassword = (e) => {
//         e.preventDefault();

//         put(route('password.update'), {
//             preserveScroll: true,
//             onSuccess: () => reset(),
//             onError: (errors) => {
//                 if (errors.password) {
//                     reset('password', 'password_confirmation');
//                     passwordInput.current.focus();
//                 }

//                 if (errors.current_password) {
//                     reset('current_password');
//                     currentPasswordInput.current.focus();
//                 }
//             },
//         });
//     };

//     return (
//         <section className={className}>
//             <header>
//                 <h2>
//                     Update Password
//                 </h2>

//                 <p>
//                     Ensure your account is using a long, random password to stay
//                     secure.
//                 </p>
//             </header>

//             <form onSubmit={updatePassword}>
//                 <div>
//                     <label htmlFor="current_password">Current Password</label>

//                     <input
//                         id="current_password"
//                         ref={currentPasswordInput}
//                         value={data.current_password}
//                         onChange={(e) =>
//                             setData('current_password', e.target.value)
//                         }
//                         type="password"
//                         autoComplete="current-password"
//                     />

//                     {errors.current_password && <p>{errors.current_password}</p>}
//                 </div>

//                 <div>
//                     <label htmlFor="update_password">New Password</label>

//                     <input
//                         id="update_password"
//                         ref={passwordInput}
//                         value={data.password}
//                         onChange={(e) => setData('password', e.target.value)}
//                         type="password"
//                         autoComplete="new-password"
//                     />

//                     {errors.password && <p>{errors.password}</p>}
//                 </div>

//                 <div>
//                     <label htmlFor="password_confirmation">Confirm Password</label>

//                     <input
//                         id="password_confirmation"
//                         value={data.password_confirmation}
//                         onChange={(e) =>
//                             setData('password_confirmation', e.target.value)
//                         }
//                         type="password"
//                         autoComplete="new-password"
//                     />

//                     {errors.password_confirmation && <p>{errors.password_confirmation}</p>}
//                 </div>

//                 <div>
//                     <button disabled={processing}>Save</button>

//                     {recentlySuccessful && (<p>Saved.</p>)}
//                 </div>
//             </form>
//         </section>
//     );
// }


import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function UpdatePasswordForm() {
    const passwordInput        = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password:      '',
        password:              '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();
        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }
                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <div style={s.card}>
            <div style={s.cardHeader}>
                <div style={s.cardIcon}>🔒</div>
                <div>
                    <div style={s.cardTitle}>Modifier le mot de passe</div>
                    <div style={s.cardSub}>Utilisez un mot de passe long et aléatoire pour sécuriser votre compte.</div>
                </div>
            </div>

            <form onSubmit={updatePassword}>
                <div style={s.fields}>
                    <div style={s.field}>
                        <label style={s.label}>Mot de passe actuel</label>
                        <input style={{...s.input, ...(errors.current_password ? s.inputError : {})}}
                            ref={currentPasswordInput}
                            type="password" value={data.current_password}
                            onChange={e => setData('current_password', e.target.value)}
                            autoComplete="current-password" placeholder="••••••••" />
                        {errors.current_password && <p style={s.error}>{errors.current_password}</p>}
                    </div>

                    <div style={s.row2}>
                        <div style={s.field}>
                            <label style={s.label}>Nouveau mot de passe</label>
                            <input style={{...s.input, ...(errors.password ? s.inputError : {})}}
                                ref={passwordInput}
                                type="password" value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                autoComplete="new-password" placeholder="••••••••" />
                            {errors.password && <p style={s.error}>{errors.password}</p>}
                        </div>

                        <div style={s.field}>
                            <label style={s.label}>Confirmer le mot de passe</label>
                            <input style={{...s.input, ...(errors.password_confirmation ? s.inputError : {})}}
                                type="password" value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                                autoComplete="new-password" placeholder="••••••••" />
                            {errors.password_confirmation && <p style={s.error}>{errors.password_confirmation}</p>}
                        </div>
                    </div>
                </div>

                <div style={s.footer}>
                    <button style={{...s.btn, opacity: processing ? .7 : 1}} disabled={processing}>
                        {processing ? '⏳ Enregistrement...' : '🔐 Mettre à jour'}
                    </button>
                    {recentlySuccessful && <span style={s.saved}>✅ Mot de passe mis à jour !</span>}
                </div>
            </form>
        </div>
    );
}

const s = {
    card:       { background: '#fff', border: '1px solid #e8edf2', borderRadius: 16, padding: 28 },
    cardHeader: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #f0f4f8' },
    cardIcon:   { width: 42, height: 42, background: '#e8f5e9', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 },
    cardTitle:  { fontSize: 16, fontWeight: 700, color: '#0a2540' },
    cardSub:    { fontSize: 13, color: '#546e7a', marginTop: 2 },
    fields:     { display: 'flex', flexDirection: 'column', gap: 14 },
    row2:       { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
    field:      { display: 'flex', flexDirection: 'column', gap: 6 },
    label:      { fontSize: 12, fontWeight: 600, color: '#1a2a3a' },
    input:      { padding: '10px 14px', border: '1px solid #e8edf2', borderRadius: 9, fontSize: 14, color: '#0a2540', background: '#f8fafc', outline: 'none' },
    inputError: { borderColor: '#e53935' },
    error:      { fontSize: 12, color: '#e53935', margin: '2px 0 0' },
    footer:     { display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, paddingTop: 16, borderTop: '1px solid #f0f4f8' },
    btn:        { padding: '10px 24px', background: '#0073b1', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
    saved:      { fontSize: 13, color: '#2e7d32', fontWeight: 500 },
};