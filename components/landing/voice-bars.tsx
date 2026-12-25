import { cn } from "@/lib/utils";

// Each bar has its own tempo and phase, so the row reads as a live sound wave, not a bounce.
const bars = [
  "[animation-delay:0ms] [animation-duration:1350ms]",
  "[animation-delay:210ms] [animation-duration:1650ms]",
  "[animation-delay:420ms] [animation-duration:1230ms]",
  "[animation-delay:105ms] [animation-duration:1870ms]",
  "[animation-delay:315ms] [animation-duration:1500ms]",
];

/** Animated "someone is speaking" bars. Size it with a height class (e.g. h-5); colour follows the text colour. */
export function VoiceBars({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center justify-center gap-[3px]", className)}>
      {bars.map((b) => (
        <span
          key={b}
          className={cn("h-full w-[3px] origin-center animate-wave-soft rounded-full bg-current motion-reduce:animate-none", b)}
        />
      ))}
    </span>
  );
}
