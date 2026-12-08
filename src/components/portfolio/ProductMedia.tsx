import type { CSSProperties } from "react";
import Image from "next/image";
import { publicAsset } from "@/lib/brand";
import type { PortfolioItem } from "@/lib/portfolio-types";
import { productDisplayStyle } from "@/lib/portfolio-types";

type Props = {
  item: PortfolioItem;
  /** "card" uses imageMaxHeight; "hero" uses heroMaxHeight */
  variant?: "card" | "hero" | "gallery";
  className?: string;
  alt?: string;
  src?: string;
};

export function productTextStyle(
  item: PortfolioItem,
): { title: CSSProperties; body: CSSProperties } {
  const sizes = productDisplayStyle(item);
  return {
    title: { fontSize: sizes.titleFontSize, lineHeight: 1.2 },
    body: { fontSize: sizes.bodyFontSize, lineHeight: 1.5 },
  };
}

function canOptimize(src: string): boolean {
  if (!src || src.startsWith("data:")) return false;
  const path = src.split("?")[0].toLowerCase();
  return src.startsWith("/") && !path.endsWith(".svg");
}

export default function ProductMedia({
  item,
  variant = "card",
  className,
  alt,
  src,
}: Props) {
  const sizes = productDisplayStyle(item);
  const maxHeight =
    variant === "hero" || variant === "gallery"
      ? sizes.heroMaxHeight
      : sizes.imageMaxHeight;
  const imageSrc = publicAsset(
    src || (variant === "hero" ? item.heroImage : item.img),
  );
  const isCard = variant === "card";
  const sizesAttr = isCard
    ? "(max-width: 768px) 100vw, 50vw"
    : "(max-width: 768px) 100vw, 1100px";
  const mediaClass = `product-media product-media--${variant}${className ? ` ${className}` : ""}`;

  return (
    <div
      className={mediaClass}
      style={isCard ? undefined : { ["--product-max-height" as string]: maxHeight }}
    >
      {canOptimize(imageSrc) ? (
        <Image
          src={imageSrc}
          alt={alt || item.title}
          {...(isCard
            ? {
                fill: true,
                style: { objectFit: "cover", objectPosition: "center center" },
              }
            : { width: 1600, height: 1200, priority: variant === "hero" })}
          sizes={sizesAttr}
          quality={75}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageSrc} alt={alt || item.title} decoding="async" />
      )}
    </div>
  );
}
