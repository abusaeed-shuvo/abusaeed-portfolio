"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

interface ProjectImageProps {
  src: string;
  alt: string;
  /** Tailwind aspect ratio class — keeps layout stable while loading. */
  aspect?: string;
  className?: string;
  /** Fallback accent color used if the image fails to load. */
  fallbackColor?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * ProjectImage — screenshot with full loading UX:
 *   1. Fixed aspect-ratio skeleton with shimmer (no layout shift).
 *   2. Fade-in on successful load.
 *   3. Graceful branded fallback if the image fails.
 */
export function ProjectImage({
  src,
  alt,
  aspect = "aspect-[16/10]",
  className,
  fallbackColor = "oklch(0.66 0.21 295)",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px",
  priority = false,
}: ProjectImageProps) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-lg",
        aspect,
        className,
      )}
    >
      {/* Skeleton while loading */}
      {state === "loading" && (
        <div className="skeleton absolute inset-0" aria-hidden="true" />
      )}

      {/* Error fallback — branded placeholder, never a broken image icon */}
      {state === "error" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{
            background: `linear-gradient(140deg, ${fallbackColor}, transparent 120%)`,
          }}
          role="img"
          aria-label={alt}
        >
          <ImageIcon
            className="h-8 w-8 text-white/80"
            aria-hidden="true"
          />
          <span className="font-mono text-xs text-white/80">preview unavailable</span>
        </div>
      )}

      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover object-top transition-opacity duration-700 ease-out",
          state === "loaded" ? "opacity-100" : "opacity-0",
        )}
        onLoad={() => setState("loaded")}
        onError={() => setState("error")}
      />
    </div>
  );
}
