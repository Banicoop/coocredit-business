// Rename to page.tsx in the sign-in route (replaces the earlier version).
// import AuthShell from '@/components/auth/AuthShell';
// import AdminSignInForm from './AdminSignInForm';

import AuthShell from "../../_components/AuthShell";
import AdminSignInForm from "./_features/AdminSignInForm";

const AdminSignInPage = () => (
  <AuthShell>
    <AdminSignInForm />
  </AuthShell>
);

export default AdminSignInPage;
