'use server';

import { verifyLoginSession } from '@/lib/login/manage-login';
import { mkdir, writeFile } from 'fs/promises';
import { extname, resolve } from 'path';

type UploadImageActionResult = {
    url: string;
    error: string;
};

export async function uploadImageAction(
    formData: FormData,
): Promise<UploadImageActionResult> {
    const isAuthenticated = await verifyLoginSession();

    const makeResult = ({ url = '', error = '' }) => ({ url, error });
    if (!isAuthenticated) {
        return makeResult({ error: 'Faca login para enviar uma imagem' });
    }
    if (!(formData instanceof FormData)) {
        return makeResult({ error: 'Dados inválidos' });
    }

    const file = formData.get('file');

    if (!(file instanceof File)) {
        return makeResult({ error: 'Arquivo inválido' });
    }

    const imageUploadMaxSize = Number(process.env.NEXT_PUBLIC_IMAGE_UPLOAD_MAX_SIZE) || 921600;
    if (file.size > Number(imageUploadMaxSize)) {
        return makeResult({ error: 'Arquivo muito grande' });
    }

    if (!file.type.startsWith('image/')) {
        return makeResult({ error: 'Imagem inválida' });
    }
    const imageUploadDirectory = process.env.IMAGE_UPLOAD_DIRECTORY || 'uploads';
    const imageExtension = extname(file.name);
    const uniqueImageName = `${Date.now()}${imageExtension}`;
    const uploadFullPath = resolve(process.cwd(), 'public', imageUploadDirectory);

    await mkdir(uploadFullPath, { recursive: true });

    const fileArrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(fileArrayBuffer);

    const imageServerUrl = process.env.IMAGE_SERVER_URL || 'http://localhost:3000/uploads';
    const fileFullPath = resolve(uploadFullPath, uniqueImageName);
    await writeFile(fileFullPath, buffer);
    const url = `${imageServerUrl}/${uniqueImageName}`;
    return makeResult({ url });
}