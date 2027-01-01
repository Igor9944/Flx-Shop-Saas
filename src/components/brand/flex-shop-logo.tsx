"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface FlexShopLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "auto" | "light" | "dark";
  priority?: boolean;
}

const SIZE_CLASSES = {
  sm: "h-7 w-[108px]",
  md: "h-9 w-[140px]",
  lg: "h-12 w-[186px]",
};

export function FlexShopLogo({
  className,
  size = "md",
  variant = "auto",
  priority = false,
}: FlexShopLogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center overflow-hidden rounded-md select-none",
        SIZE_CLASSES[size],
        className
      )}
    >
      {variant !== "dark" && (
        <Image
          src="/images/flex-shop-logo-light.jpg"
          alt="FLEX SHOP"
          fill
          priority={priority}
          sizes="200px"
          className={cn(
            "object-contain object-center mix-blend-multiply",
            variant === "auto" && "dark:hidden"
          )}
        />
      )}
      {variant !== "light" && (
        <Image
          src="/images/flex-shop-logo-dark.jpg"
          alt="FLEX SHOP"
          fill
          priority={priority}
          sizes="200px"
          className={cn(
            "object-contain object-center",
            variant === "auto" && "hidden dark:block"
          )}
        />
      )}
    </span>
  );
}
