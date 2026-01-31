import { findAllPublicPostsCached } from "@/lib/post/queries/public";
import { PostCoverImage } from "../PostCoverImage";
import { PostSummary } from "../PostSummary";
import ErrorMessage from "../ErrorMessage";

export async function PostFeatured() {
    const posts = await findAllPublicPostsCached();
    if (posts.length <= 0) {
        return <ErrorMessage contentTitle="Nenhum post encontrado" content="Nenhum post encontrado" />;
    }
    const post = posts[0];
    const postLink = `/post/${post.slug}`;
    // Normalizar a data para sempre ser uma string ISO válida
    const normalizedDate = post.createdAt instanceof Date 
      ? post.createdAt.toISOString() 
      : new Date(post.createdAt).toISOString();

    return (
        <section className="grid grid-cols-1 gap-8 mb-16 sm:grid-cols-2 group">
            <PostCoverImage
                imageProps={{
                    src: post.coverImageUrl,
                    alt: post.title,
                    width: 1200,
                    height: 720,
                    priority: true,
                }}
                linkProps={{ href: postLink }}
            />

            <PostSummary
              postHeading='h1'
              postLink={postLink}
              postCreatedAt={normalizedDate}
              postTitle={post.title}
              postExcerpt={post.excerpt}
            />
        </section>
    );
}
