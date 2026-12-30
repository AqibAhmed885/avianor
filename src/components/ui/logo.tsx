import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoVariant = "full" | "mark" | "wordmark";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  asImage?: boolean;
  inverted?: boolean;
}

export function Logo({
  variant = "full",
  className,
  asImage = false,
  inverted = false,
}: LogoProps) {
  const mark = (
    <LogoImage variant={variant} inverted={inverted} className={className} />
  );

  if (asImage) return mark;

  return (
    <Link
      href="/"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-indigo focus-visible:ring-offset-2 rounded"
      aria-label="Avionieer Engineering Services — Home"
    >
      {mark}
    </Link>
  );
}

function LogoImage({
  variant,
  inverted,
  className,
}: {
  variant: LogoVariant;
  inverted: boolean;
  className?: string;
}) {
  if (variant === "mark") {
    return (
      <Image
        src="/brand/logo-mark.png"
        alt="Avionieer Engineering Services"
        width={40}
        height={40}
        className={cn("h-10 w-auto", className)}
        priority
      />
    );
  }

  if (variant === "wordmark") {
    return (
      <Image
        src={inverted ? "/brand/logo-white.png" : "/brand/logo.png"}
        alt="Avionieer Engineering Services"
        width={140}
        height={32}
        className={cn("h-10 w-auto max-w-full object-contain", className)}
        priority
      />
    );
  }

  // Default: full lockup
  return (
    <Image
      src={inverted ? "/brand/logo-white.png" : "/brand/logo.png"}
      alt="Avionieer Engineering Services"
      width={169}
      height={60}
      className={cn("h-12 w-auto max-w-full object-contain sm:h-14 lg:h-11 xl:h-14", className)}
      priority
    />
  );
}
