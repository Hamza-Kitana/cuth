import { useState } from "react";
import { youtubeThumbnail } from "@/data/videos";

const fallbacks = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&auto=format&fit=crop&q=70",
];

export function YoutubeThumbnail({
  videoId,
  alt,
  className,
  fallbackIndex = 0,
}: {
  videoId: string;
  alt: string;
  className?: string;
  fallbackIndex?: number;
}) {
  const [src, setSrc] = useState(() => youtubeThumbnail(videoId, "hq"));

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (src.includes("hqdefault")) {
          setSrc(youtubeThumbnail(videoId, "mq"));
          return;
        }
        setSrc(fallbacks[fallbackIndex % fallbacks.length]);
      }}
    />
  );
}
