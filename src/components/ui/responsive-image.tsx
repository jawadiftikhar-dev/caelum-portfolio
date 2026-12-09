import { withBasePath } from "@/lib/utils";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  widths?: number[];
  fallbackWidth?: number;
};

/**
 * Serves pre-generated WebP variants directly, so above-the-fold images do
 * not wait for a server-side image transform and every viewport gets an
 * appropriately sized file.
 */
export function ResponsiveImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  widths = [480, 800, 1200, 1600],
  fallbackWidth = 1200,
}: ResponsiveImageProps) {
  const base = withBasePath(src).replace(/\.[^.]+$/, "");
  const srcSet = widths
    .map((width) => `${base}-${width}.webp ${width}w`)
    .join(", ");

  return (
    <img
      src={`${base}-${fallbackWidth}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
