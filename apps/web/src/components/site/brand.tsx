import Link from "next/link";
import { cn } from "@/lib/cn";

/** YSB mark: a branching sprout forming a "Y", with the red disc of the flag as the rising sun. */
export function Mark({ size = 32, className, inverted }: { size?: number; className?: string; inverted?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill={inverted ? "#FFFFFF" : "#15803D"} />
      <path d="M16 25V15.5M16 15.5L9.5 9M16 15.5L22.5 9" stroke={inverted ? "#14532D" : "#FFFFFF"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="23.5" cy="8" r="2.6" fill="#E0322F" />
    </svg>
  );
}

export function Wordmark({ className, inverted, compact }: { className?: string; inverted?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="Youth Startup Bangladesh — home">
      <Mark inverted={inverted} />
      <span className={cn("leading-none", inverted ? "text-white" : "text-ink-900")}>
        <span className="block text-[15px] font-semibold tracking-tight">Youth Startup Bangladesh</span>
        {!compact && <span className={cn("mt-0.5 block text-[11px] tracking-wide", inverted ? "text-white/60" : "text-ink-500")}>Where Young Ideas Become Ventures</span>}
      </span>
    </Link>
  );
}
