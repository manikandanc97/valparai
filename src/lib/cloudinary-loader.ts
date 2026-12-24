export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  // f_auto lets Cloudinary serve HEIC originals as WebP/JPG; c_limit with a
  // capped width stops card/gallery images being requested at 3840px.
  const params = [
    "f_auto",
    "c_limit",
    `w_${Math.min(width, 1600)}`,
    `q_${quality || 75}`,
  ].join(",");
  
  // If it's already a cloudinary URL, replace the default upload part with our params
  if (src.includes("res.cloudinary.com")) {
    return src.replace("/upload/", `/upload/${params}/`);
  }
  
  return src;
}
