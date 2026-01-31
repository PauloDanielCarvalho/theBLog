'use client';
import { Trash2Icon } from "lucide-react";
import clsx from "clsx";
import { deletePostAction } from "@/actions/post/delete-post-action";
import { useTransition } from "react";
import { Dialog } from "@/components/Dialog";
import { useState } from "react";
import { toast } from "react-toastify";

type DeletePostButtonProps = {
    title: string;
    id: string;
}

export function DeletePostButton({ title, id }: DeletePostButtonProps) {
    const [isPending, startTransition] = useTransition();
    const [showDialog, setShowDialog] = useState(false);

    async function handleConfirm() {
        startTransition(async () => {
            toast.dismiss();
            const result = await deletePostAction(id);
            setShowDialog(false);
            if (result.error) {
                toast.error('Erro ao deletar o post: ' + result.error);
                return;
            }
            toast.success('Post deletado com sucesso');
        });
    }

    async function handleClick() {
        setShowDialog(true);
    }

    return (
    <>
    <button className={clsx('text-red-500 hover:scale-110 hover:text-red-700 transition',
        'cursor-pointer',
        '[&_svg]:w-4 [&_svg]:h-4',
        'disabled:text-slate-600 disabled:cursor-not-allowed')}
        aria-label={`Delete post ${title}`}
        title={`Delete post ${title}`}
        onClick={handleClick}
        disabled={isPending}
    >
        <Trash2Icon />
    </button>
    {showDialog && <Dialog isVisible={showDialog} title={"Delete Post"} content={<p>Are you sure you want to delete the post {title}?</p>} onConfirm={handleConfirm}
    onCancel={() => setShowDialog(false)} disabled={isPending} />}
    </>
    );
}