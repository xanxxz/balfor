import NextImage, { getImageProps, type ImageProps } from "next/image";
import { preload } from "react-dom";

import imageWidths from "@/content/image-widths.json";
import { withBasePath } from "@/lib/public-path";

const responsiveWidths: Record<string, readonly number[] | undefined> = imageWidths;

export function Image(props: ImageProps) {
  const { src: source, sizes } = props;
  if (typeof source === "string") {
    const src = withBasePath(source);
    const widths = responsiveWidths[source];

    if (widths && sizes) {
      const { props: image } = getImageProps({ ...props, src, unoptimized: true });
      const srcSet = widths.map((width, index) => {
        const path = index === widths.length - 1
          ? src
          : withBasePath(source.replace(/\.webp$/u, `-${width}w.webp`));
        return `${path} ${width}w`;
      }).join(", ");

      if (props.preload || props.priority) {
        preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
      }

      // These files are precalculated so static hosting can serve a native srcset.
      // eslint-disable-next-line @next/next/no-img-element
      return <img {...image} alt={props.alt} sizes={sizes} srcSet={srcSet} src={src} />;
    }

    return <NextImage {...props} src={src} unoptimized />;
  }

  return <NextImage {...props} unoptimized />;
}
