import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";

export const mdxComponents = {
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre data-testid="code-block" {...props} />
  ),
  img: ({ src = "", alt = "", className }: ComponentPropsWithoutRef<"img">) => (
    <Image
      src={typeof src === "string" ? src : ""}
      alt={alt}
      width={1200}
      height={630}
      sizes="100vw"
      className={`my-6 h-auto w-full rounded-2xl ${className ?? ""}`}
      data-testid="optimized-image"
    />
  ),
};
