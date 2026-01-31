import { ManagePostForm } from '@/components/admin/ManagePostForm';
import { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Criar Post',
    description: 'Criar Post',
}

export default async function AdminPostNewPage() {
    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-extrabold'>Criar Post</h1>
            <ManagePostForm mode='create' />
        </div>
    );
}