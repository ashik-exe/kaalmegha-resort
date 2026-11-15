import { cn } from "@/lib/cn";

/**
 * Kaalmegha mark: two mist ridges and a low sun, drawn as line work so it
 * inherits the surface colour instead of shipping a boxed raster logo.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      <path
        d="M2.5 18.5c3.4-5.6 6.6-8.4 9.6-8.4s5.6 2.4 8.4 7.2"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M5.6 23.2c2.7-4.2 5.2-6.3 8-6.3 2.7 0 5.2 1.9 7.8 5.7"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.62"
      />
      <circle cx="20.6" cy="7.1" r="1.55" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Mark />
      <span className="flex flex-col leading-none">
        <span className="text-[0.8rem] font-medium uppercase tracking-[0.26em]">Kaalmegha</span>
        {!compact && (
          <span className="mt-1 text-[0.5625rem] uppercase tracking-[0.22em] opacity-60">
            Country Club &amp; Resort
          </span>
        )}
      </span>
    </span>
  );
}
