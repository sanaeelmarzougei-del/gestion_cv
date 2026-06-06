// import { Link, useForm, usePage } from '@inertiajs/react';

// export default function UpdateProfileInformation({
//     mustVerifyEmail,
//     status,
//     className = '',
// }) {
//     const user = usePage().props.auth.user;

//     const { data, setData, patch, errors, processing, recentlySuccessful } =
//         useForm({
//             name: user.name,
//             email: user.email,
//         });

//     const submit = (e) => {
//         e.preventDefault();

//         patch(route('profile.update'));
//     };

//     return (
//         <section className={className}>
//             <header>
//                 <h2>Profile Information</h2>
//                 <p>Update your account's profile information and email address.</p>
//             </header>

//             <form onSubmit={submit}>
//                 <div>
//                     <label htmlFor="name">Name</label>

//                     <input
//                         type="text"
//                         id="name"
//                         value={data.name}
//                         onChange={(e) => setData('name', e.target.value)}
//                         required
//                         autoComplete="name"
//                     />

//                     {errors.name && <p>{errors.name}</p>}
//                 </div>

//                 <div>
//                     <label htmlFor="email">Email</label>

//                     <input
//                         id="email"
//                         type="email"
//                         value={data.email}
//                         onChange={(e) => setData('email', e.target.value)}
//                         required
//                         autoComplete="username"
//                     />

//                     {errors.email && <p>{errors.email}</p>}
//                 </div>

//                 {mustVerifyEmail && user.email_verified_at === null && (
//                     <div>
//                         <p>
//                             Your email address is unverified.
//                             <Link
//                                 href={route('verification.send')}
//                                 method="post"
//                                 as="button"
//                             >
//                                 Click here to re-send the verification email.
//                             </Link>
//                         </p>

//                         {status === 'verification-link-sent' && (
//                             <div>
//                                 A new verification link has been sent to your
//                                 email address.
//                             </div>
//                         )}
//                     </div>
//                 )}

//                 <div>
//                     <button disabled={processing}>Save</button>

//                     {recentlySuccessful && (<p>Saved.</p>)}
//                 </div>
//             </form>
//         </section>
//     );
// }
import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformationForm({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name:  user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <div style={s.card}>
            <div style={s.cardHeader}>
                <div style={s.cardIcon}>✏️</div>
                <div>
                    <div style={s.cardTitle}>Informations du profil</div>
                    <div style={s.cardSub}>Mettez à jour votre nom et votre adresse email.</div>
                </div>
            </div>

            <form onSubmit={submit}>
                <div style={s.row2}>
                    <div style={s.field}>
                        <label style={s.label}>Nom complet</label>
                        <input style={{...s.input, ...(errors.name ? s.inputError : {})}}
                            type="text" value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            required autoComplete="name" placeholder="Votre nom" />
                        {errors.name && <p style={s.error}>{errors.name}</p>}
                    </div>

                    <div style={s.field}>
                        <label style={s.label}>Adresse email</label>
                        <input style={{...s.input, ...(errors.email ? s.inputError : {})}}
                            type="email" value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            required autoComplete="username" placeholder="votre@email.com" />
                        {errors.email && <p style={s.error}>{errors.email}</p>}
                    </div>
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div style={s.verifyBox}>
                        <p style={s.verifyText}>
                            Votre email n'est pas vérifié.{' '}
                            <Link href={route('verification.send')} method="post" as="button" style={s.verifyLink}>
                                Renvoyer l'email de vérification.
                            </Link>
                        </p>
                        {status === 'verification-link-sent' && (
                            <p style={s.successMsg}>✅ Un nouveau lien a été envoyé à votre adresse email.</p>
                        )}
                    </div>
                )}

                <div style={s.footer}>
                    <button style={{...s.btn, opacity: processing ? .7 : 1}} disabled={processing}>
                        {processing ? '⏳ Enregistrement...' : '💾 Enregistrer'}
                    </button>
                    {recentlySuccessful && <span style={s.saved}>✅ Enregistré avec succès !</span>}
                </div>
            </form>
        </div>
    );
}

const s = {
    card:       { background: '#fff', border: '1px solid #e8edf2', borderRadius: 16, padding: 28 },
    cardHeader: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24, paddingBottom: 20, borderBottom: '1px solid #f0f4f8' },
    cardIcon:   { width: 42, height: 42, background: '#e3f2fd', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 },
    cardTitle:  { fontSize: 16, fontWeight: 700, color: '#0a2540' },
    cardSub:    { fontSize: 13, color: '#546e7a', marginTop: 2 },
    row2:       { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 8 },
    field:      { display: 'flex', flexDirection: 'column', gap: 6 },
    label:      { fontSize: 12, fontWeight: 600, color: '#1a2a3a' },
    input:      { padding: '10px 14px', border: '1px solid #e8edf2', borderRadius: 9, fontSize: 14, color: '#0a2540', background: '#f8fafc', outline: 'none', transition: 'border .2s' },
    inputError: { borderColor: '#e53935' },
    error:      { fontSize: 12, color: '#e53935', margin: '2px 0 0' },
    verifyBox:  { background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 9, padding: '12px 16px', marginBottom: 16 },
    verifyText: { fontSize: 13, color: '#795548', margin: 0 },
    verifyLink: { color: '#0073b1', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, textDecoration: 'underline', padding: 0 },
    successMsg: { fontSize: 13, color: '#2e7d32', marginTop: 6 },
    footer:     { display: 'flex', alignItems: 'center', gap: 16, marginTop: 20, paddingTop: 16, borderTop: '1px solid #f0f4f8' },
    btn:        { padding: '10px 24px', background: '#0073b1', color: '#fff', border: 'none', borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
    saved:      { fontSize: 13, color: '#2e7d32', fontWeight: 500 },
};