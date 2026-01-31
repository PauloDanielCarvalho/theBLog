import { formatDateTime } from "@/utils/formart-datetime";

type PostDateProps = {
    dateTime: string;
}

export function PostDate({ dateTime }: PostDateProps) {
    return (
        <time
                className='text-slate-600 block text-sm/tight'
                dateTime={dateTime}
              >
                {formatDateTime(dateTime)}
              </time>
    );
}