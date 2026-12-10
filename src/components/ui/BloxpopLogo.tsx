import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface BloxpopLogoProps {
  variant?: "wordmark" | "avatar";
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * BLOXPOP Brand Logo — uses original wordmark (960x325 transparent RGBA)
 * or square social avatar (512x512) without stretching, recoloring, or retyping.
 */
export function BloxpopLogo({
  variant = "wordmark",
  size = "md",
  className = "",
}: BloxpopLogoProps) {
  if (variant === "avatar") {
    const avatarSize = {
      sm: { px: 36, cls: "h-9 w-9" },
      md: { px: 44, cls: "h-11 w-11" },
      lg: { px: 56, cls: "h-14 w-14" },
    }[size];

    return (
      <div
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-[#161616] bg-[#FFCC00] select-none",
          avatarSize.cls,
          className
        )}
      >
        <Image
          src="/brand/bloxpop-avatar.png"
          alt="BLOXPOP"
          width={avatarSize.px}
          height={avatarSize.px}
          className="h-full w-full object-cover"
          priority
        />
      </div>
    );
  }

  const wordmarkSize = {
    sm: { width: 104, height: 35, cls: "h-7 w-auto" },
    md: { width: 130, height: 44, cls: "h-8 sm:h-9 w-auto" },
    lg: { width: 168, height: 57, cls: "h-11 sm:h-12 w-auto" },
  }[size];

  return (
    <div className={cn("inline-flex shrink-0 items-center select-none py-0.5", className)}>
      <Image
        src="/brand/bloxpop-wordmark.png"
        alt="BLOXPOP"
        width={wordmarkSize.width}
        height={wordmarkSize.height}
        className={cn("object-contain shrink-0", wordmarkSize.cls)}
        priority
      />
    </div>
  );
}
