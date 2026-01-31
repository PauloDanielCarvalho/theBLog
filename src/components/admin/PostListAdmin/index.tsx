import { findAllPostsAdmin } from "@/lib/post/queries/admin";
import Link from "next/link";
import clsx from "clsx";

import { DeletePostButton } from "../DeletePostButton";
import ErrorMessage from "../../ErrorMessage";



export default async function PostListAdmin() {
    const posts = await findAllPostsAdmin();
    if (posts.length <= 0) return <ErrorMessage contentTitle="Nenhum post encontrado" content="Nenhum post encontrado" />;
    return (
        <div className="mb-16">

            {posts.map((post) => {
                return <div className={clsx('py-2 px-2', !post.published && 'bg-slate-300', 'flex gap-2 items-center justify-between')} key={post.id}>
                    <Link href={`/admin/post/${post.id}`}>{post.title}</Link>

                    {!post.published && <span className="text-xs text-slate-600 italic">Not published</span>}


                    <DeletePostButton title={post.title} id={post.id} />

                </div>
            })}
            
        </div>
    );
}