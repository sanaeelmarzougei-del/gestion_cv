// import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
// import { Head } from '@inertiajs/react';
// import DeleteUserForm from './Partials/DeleteUserForm';
// import UpdatePasswordForm from './Partials/UpdatePasswordForm';
// import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

// export default function Edit({ mustVerifyEmail, status }) {
//     return (
//         <AuthenticatedLayout
//             header={
//                 <h2>Profile</h2>
//             }
//         >
//             <Head title="Profile" />

//             <div>
//                 <div>
//                     <div>
//                         <UpdateProfileInformationForm
//                             mustVerifyEmail={mustVerifyEmail}
//                             status={status}
//                         />
//                     </div>

//                     <div>
//                         <UpdatePasswordForm />
//                     </div>

//                     <div>
//                         <DeleteUserForm />
//                     </div>
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout>
            <Head title="Mon Profil" />

            <div style={s.page}>
                <div style={s.header}>
                    <div style={s.headerIcon}>👤</div>
                    <div>
                        <h1 style={s.headerTitle}>Mon Profil</h1>
                        <p style={s.headerSub}>Gérez vos informations personnelles et la sécurité de votre compte</p>
                    </div>
                </div>

                <div style={s.grid}>
                    <UpdateProfileInformationForm
                        mustVerifyEmail={mustVerifyEmail}
                        status={status}
                    />
                    <UpdatePasswordForm />
                    <DeleteUserForm />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

const s = {
    page:       { padding: '32px 36px', maxWidth: 860, margin: '0 auto' },
    header:     { display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 },
    headerIcon: { width: 52, height: 52, background: 'linear-gradient(135deg,#0073b1,#4fc3f7)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 },
    headerTitle:{ fontSize: 24, fontWeight: 800, color: '#0a2540', margin: 0 },
    headerSub:  { fontSize: 13, color: '#546e7a', marginTop: 4 },
    grid:       { display: 'flex', flexDirection: 'column', gap: 24 },
};
