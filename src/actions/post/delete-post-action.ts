'use server';

import { asyncDelay } from "@/utils/async-delay";
import { logColor } from "@/utils/log-color";
import { postRepository } from "@/repositories/post";

import { revalidateTag } from "next/cache";
import { verifyLoginSession } from "@/lib/login/manage-login";


export async function deletePostAction(id: string) {
    await asyncDelay(2000);
    const isAuthenticated = await verifyLoginSession();
    if (!isAuthenticated) {
        return { error: 'Faca login para deletar um post' };
    }
    logColor('Deleting post', id);
    if (!id || typeof id !== 'string') {
        return { error: 'Dados inválidos' };
    }
    let post;
    try {
        post = await postRepository.delete(id);
    } catch (error) {
        if (error instanceof Error) {
            return { error: error.message };
        }
        return { error: 'Erro ao deletar post' };
    }

    revalidateTag(`post-${post.slug}`, 'max');
    revalidateTag('posts', 'max');
    return { error: '' };
}