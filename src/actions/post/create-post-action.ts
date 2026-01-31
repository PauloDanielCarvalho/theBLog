'use server';


import { makePartialPublicPost, PublicPost } from '@/dto/post/dto';
import { PostCreateSchema } from '@/lib/post/validations';
import { PostModel } from '@/models/post/post-model';
import { getZodErrorMessages } from '@/utils/get-zod-error-messages';
import { makeSlugFromText } from '@/utils/make-slug-from-text';
import { v4 as uuidv4 } from 'uuid';
import { revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { postRepository } from '@/repositories/post';
import { verifyLoginSession } from '@/lib/login/manage-login';

type CreatePostActionState = {
	formState: PublicPost;
	errors: string[];
	success?: string;
};

export async function createPostAction(
	prevState: CreatePostActionState,
	formData: FormData,
): Promise<CreatePostActionState> {
	const isAuthenticated = await verifyLoginSession();
	if (!(formData instanceof FormData)) {
		return {
			formState: prevState.formState,
			errors: ['Dados inválidos'],
		};
	}

	const formDataToObj = Object.fromEntries(formData.entries());
	const zodParsedObj = PostCreateSchema.safeParse(formDataToObj);

	if (!isAuthenticated) {
		return {
			formState: prevState.formState,
			errors: ['Faca login para criar um post'],
		};
	}

	if (!zodParsedObj.success) {
		const errors = getZodErrorMessages(zodParsedObj.error);
		console.log('errors', errors);
		return {
			errors,
			formState: makePartialPublicPost(formDataToObj),
		};
	}

	const validPostData = zodParsedObj.data;
	const newPost: PostModel = {
		...validPostData,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		id: uuidv4(),
		slug: makeSlugFromText(validPostData.title),
	};
	
	try {
		await postRepository.create(newPost);
	} catch (error) {
		if (error instanceof Error) {
			return {
				errors: [error.message],
				formState: newPost,
			};
		}
		return {
			errors: ['Erro ao criar post'],
			formState: newPost,
		};
	}
	revalidateTag('posts', 'max');
	redirect(`/admin/post/${newPost.slug}?created=1`);
}