import type { CSSProperties } from "react";
import { photoSrcSet, type Photo as PhotoData } from "@/content/photos";

/** Eigen foto van Royal: responsief, vaste verhouding (geen layout-verspringing), standaard lazy. */
export function Photo({
  photo,
  sizes,
  className = "",
  priority = false,
  style,
}: {
  photo: PhotoData;
  sizes: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
}) {
  const { src, srcSet } = photoSrcSet(photo);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- statische export; varianten gemaakt met scripts/process-photos.sh
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={photo.alt}
      width={photo.w}
      height={photo.h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.position, ...style }}
    />
  );
}

/** Het lotusblad als beeldkader: twee ronde, twee spitse hoeken. */
export const petalFrame: CSSProperties = { borderRadius: "0 50% 0 50%" };
