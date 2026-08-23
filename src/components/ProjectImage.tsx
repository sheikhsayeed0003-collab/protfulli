"use client";

import Image from "next/image";

export function ProjectImage({
  src,
  alt,
  className = "object-cover",
  sizes = "33vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  if (!src) {
    return <div className="h-full w-full bg-white/5" />;
  }

  const external = /^https?:\/\//i.test(src);

  if (external) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={`absolute inset-0 h-full w-full ${className}`} />
    );
  }

  return (
    <Image src={src} alt={alt} fill className={className} sizes={sizes} />
  );
}
