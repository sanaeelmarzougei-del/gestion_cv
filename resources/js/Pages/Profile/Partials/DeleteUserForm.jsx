// import { useForm } from '@inertiajs/react';
// import { useRef } from 'react';

// export default function DeleteUserForm({ className = '' }) {

//     const passwordInput = useRef();

//     const {
//         data,
//         setData,
//         delete: destroy,
//         processing,
//         reset,
//         errors,
//         clearErrors,
//     } = useForm({
//         password: '',
//     });

//     const deleteUser = (e) => {
//         e.preventDefault();

//         const isConfirmed = window.confirm("Are you sure you want to delete your account?");

//         if (isConfirmed) {
//             destroy(route('profile.destroy'), {
//                 preserveScroll: true,
//                 onSuccess: () => clearErrors(),
//                 onError: () => passwordInput.current.focus(),
//                 onFinish: () => reset(),
//             });
//         }
//     };


//     return (
//         <section className={className}>
//             <header>
//                 <h2>
//                     Delete Account
//                 </h2>

//                 <p>
//                     Once your account is deleted, all of its resources and data
//                     will be permanently deleted. Before deleting your account,
//                     please download any data or information that you wish to
//                     retain.
//                 </p>
//             </header>

//             <form onSubmit={deleteUser}>
//                 <div>
//                     <label htmlFor="password">Password</label>

//                     <input
//                         id="password"
//                         type="password"
//                         name="password"
//                         ref={passwordInput}
//                         value={data.password}
//                         onChange={(e) =>
//                             setData('password', e.target.value)
//                         }
//                         placeholder="Password"
//                     />

//                     {errors.password && <p>{errors.password}</p>}
//                 </div>

//                 <div>
//                     <button disabled={processing}>
//                         Delete Account
//                     </button>
//                 </div>
//             </form>
//         </section>
//     );
// }


import { useForm } from '@inertiajs/react';
import { useRef } from 'react';

export default function DeleteUserForm() {
    const passwordInput = useRef();

    const { data, setData, delete: destroy, processing, reset, errors, clearErrors } = useForm({
        password: '',
    });

    const deleteUser = (e) => {
        e.preventDefault();
        const isConfirmed = window.confirm('⚠️ Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.');
        if (isConfirmed) {
            destroy(route('profile.destroy'), {
                preserveScroll: true,
                onSuccess: () => clearErrors(),
                onError:   () => passwordInput.current.focus(),
                onFinish:  () => reset(),
            });
        }
    };

    return (
        <div style={s.card}>
            <div style={s.cardHeader}>
                <div style={s.cardIcon}>🗑️</div>
                <div>
                    <div style={s.cardTitle}>Supprimer le compte</div>
                    <div style={s.cardSub}>Une fois supprimé, toutes les données seront définitivement effacées.</div>
                </div>
            </div>

            <div style={s.warning}>
                <span style={s.warningIcon}>⚠️</span>
                <p style={s.warningText}>
                    Avant de supprimer votre compte, veuillez télécharger toutes les données que vous souhaitez conserver.
                    Cette action est <strong>irréversible</strong>.
                </p>
            </div>

            <form onSubmit={deleteUser}>
                <div style={s.field}>
                    <label style={s.label}>Confirmez avec votre mot de passe</label>
                    <input style={{...s.input, ...(errors.password ? s.inputError : {})}}
                        ref={passwordInput}
                        type="password" value={data.password}
                        onChange={e => setData('password', e.target.value)}
                        placeholder="Entrez votre mot de passe" />
                    {errors.password && <p style={s.error}>{errors.password}</p>}
                </div>

                <div style={s.footer}>
                    <button style={{...s.btnDanger, opacity: processing ? .7 : 1}} disabled={processing}>
                        {processing ? '⏳ Suppression...' : '🗑️ Supprimer mon compte'}
                    </button>
                </div>
            </form>
        </div>
    );
}

const s = {
    card:        { background: '#fff', border: '1px solid #ffcdd2', borderRadius: 16, padding: 28 },
    cardHeader:  { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #fce4ec' },
    cardIcon:    { width: 42, height: 42, background: '#fce4ec', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 },
    cardTitle:   { fontSize: 16, fontWeight: 700, color: '#b71c1c' },
    cardSub:     { fontSize: 13, color: '#546e7a', marginTop: 2 },
    warning:     { display: 'flex', gap: 12, alignItems: 'flex-start', background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 10, padding: '12px 16px', marginBottom: 20 },
    warningIcon: { fontSize: 18, flexShrink: 0 },
    warningText: { fontSize: 13, color: '#795548', margin: 0, lineHeight: 1.6 },
    field:       { display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 360 },
    label:       { fontSize: 12, fontWeight: 600, color: '#1a2a3a' },
    input:       { padding: '10px 14px', border: '1px solid #e8edf2', borderRadius: 9, fontSize: 14, color: '#0a2540', background: '#f8fafc', outline: 'none' },
    inputError:  { borderColor: '#e53935' },
    error:       { fontSize: 12, color: '#e53935', margin: '2px 0 0' },
    footer:      { marginTop: 20, paddingTop: 16, borderTop: '1px solid #fce4ec' },
    btnDanger:   { padding: '10px 24px', background: '#e53935', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
};