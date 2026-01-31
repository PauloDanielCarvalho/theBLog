import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

type PostCoverImageProps = {
  imageProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;
};

export function PostCoverImage({ imageProps, linkProps }: PostCoverImageProps) {
  return (
    <Link
      className={clsx(
        "w-full h-full overflow-hidden rounded-xl",
        imageProps.className
      )}
      {...linkProps}
    >
      <Image
        className={clsx(
          "group-hover:scale-105 object-cover object-center transition w-full h-full",
          imageProps.className
        )}
        {...imageProps}
        alt={imageProps.alt}
      />
    </Link>
  );
}
