import NextImage, { type ImageProps } from "next/image";

import { withBasePath } from "@/lib/public-path";

export function Image(props: ImageProps) {
  const src =
    typeof props.src === "string" ? withBasePath(props.src) : props.src;

  return (
    <NextImage
      {...props}
      src={src}
      unoptimized={process.env.NEXT_PUBLIC_BASE_PATH ? true : props.unoptimized}
    />
  );
}
