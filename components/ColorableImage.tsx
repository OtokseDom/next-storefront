"use client";

import Image from "next/image";
import { useState } from "react";

interface ColorableImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  forceGrayscale?: boolean;
}

export default function ColorableImage({
  src,
  alt,
  sizes,
  priority = false,
  forceGrayscale = false,
}: ColorableImageProps) {
  const [isHeld, setIsHeld] = useState(false);

  // Touch devices have no hover, so a held touch mirrors the desktop color reveal.
  const colorClasses = `grayscale transition-all duration-300 ${
    isHeld ? "grayscale-0" : ""
  } group-hover:grayscale-0 hover:grayscale-0`;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      draggable={false}
      onTouchStart={() => setIsHeld(true)}
      onTouchEnd={() => setIsHeld(false)}
      onTouchCancel={() => setIsHeld(false)}
      className={
        forceGrayscale
          ? "object-cover grayscale contrast-150"
          : `object-cover ${colorClasses}`
      }
    />
  );
}
