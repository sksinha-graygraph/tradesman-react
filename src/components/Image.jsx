import dimensions from "../data/imageDimensions.json";

// Reserve the intrinsic aspect ratio and let the browser choose the right size.
// Above-the-fold images explicitly opt into eager loading at their call sites.
export default function Image({ src, loading = "lazy", decoding = "async", sizes = "(min-width: 1024px) 50vw, 100vw", width, height, ...props }) {
  const image = dimensions[src];
  const srcSet = image?.[2].map((w) => `${w === image[0] ? src : src.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`).join(", ");
  return <img {...props} src={src} srcSet={srcSet} sizes={srcSet ? sizes : undefined}
    width={width ?? image?.[0]} height={height ?? image?.[1]} loading={loading} decoding={decoding} />;
}
