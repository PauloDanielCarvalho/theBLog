import { PostHeading } from "../PostHeading";
import { PostDate } from "../PostDate";

type PostSummaryProps = {
    postHeading: 'h1' | 'h2';
    postLink: string;
    postCreatedAt: string;
    postTitle: string;
    postExcerpt: string;
}

export function PostSummary({ postHeading, postLink, postCreatedAt, postTitle, postExcerpt }: PostSummaryProps) {
    
    return (
        <div className='flex flex-col gap-4 sm:justify-center'>
              <PostDate dateTime={postCreatedAt} />

              <PostHeading as={postHeading} url={postLink}>
                {postTitle}
              </PostHeading>

              <p>{postExcerpt}</p>
            </div>
    );
}