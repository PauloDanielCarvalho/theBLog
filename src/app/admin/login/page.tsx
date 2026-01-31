import { LoginForm } from '@/components/admin/LoginForm';
import ErrorMessage from '@/components/ErrorMessage';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Login',
    
};

export default async function AdminLoginPage() {
    const allowLogin = Boolean(Number(process.env.ALLOW_LOGIN));
    if (!allowLogin) {
        return <ErrorMessage pageTitle='Login não permitido' contentTitle='404' content='Login não permitido' />;
    }
    return <LoginForm />;
}