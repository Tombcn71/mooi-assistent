import { cn } from "@/lib/utils";

const bars = [
  "h-6 [animation-delay:0ms]",
  "h-10 [animation-delay:120ms]",
  "h-8 [animation-delay:240ms]",
  "h-12 [animation-delay:60ms]",
  "h-7 [animation-delay:300ms]",
  "h-11 [animation-delay:180ms]",
  "h-6 [animation-delay:360ms]",
  "h-9 [animation-delay:90ms]",
  "h-12 [animation-delay:210ms]",
  "h-7 [animation-delay:30ms]",
  "h-10 [animation-delay:270ms]",
  "h-6 [animation-delay:150ms]",
];

export function Waveform({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("flex h-12 items-center justify-center gap-1", className)}
    >
      {bars.map((bar, i) => (
        <span
          key={i}
          className={cn(
            "w-1 origin-center animate-wave rounded-full bg-foreground/40 motion-reduce:animate-none",
            bar,
          )}
        />
      ))}
    </div>
  );
}
