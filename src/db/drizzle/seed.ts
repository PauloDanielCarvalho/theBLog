import { drizzleDb } from ".";
import { postsTable } from "./schemas";
import { JsonPostRepository } from "@/repositories/post/json-post-repository";


(async () => {
    await drizzleDb.delete(postsTable);
    const posts = await new JsonPostRepository().findAll();
    try {
        // Converter PostModel para o formato esperado pelo Drizzle
        const postsToInsert = posts.map(post => ({
            id: post.id,
            slug: post.slug,
            title: post.title,
            author: post.author,
            excerpt: post.excerpt,
            content: post.content,
            coverImageUrl: post.coverImageUrl,
            published: post.published,
            createdAt: post.createdAt instanceof Date 
                ? post.createdAt.toISOString() 
                : new Date(post.createdAt).toISOString(),
            updatedAt: post.updatedAt instanceof Date 
                ? post.updatedAt.toISOString() 
                : new Date(post.updatedAt).toISOString(),
        }));
        
        await drizzleDb.insert(postsTable).values(postsToInsert);
        
        console.log('Posts seeded successfully');
    } catch (error) {
        console.error(error);
    }
})();