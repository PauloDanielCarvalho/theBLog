import { cache } from "react";
import { postRepository } from "@/repositories/post";

export const findPostByIdAdmin = cache(
    async (id: string) => await postRepository.findById(id),
);

export const findAllPostsAdmin = cache(
    async () => await postRepository.findAll(),
);

