"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Mic, SendHorizontal, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Dict } from "@/lib/i18n";
import { Waveform } from "./waveform";

type Phase = "greeting" | "speaking" | "sent" | "thinking" | "answering" | "pause";

const GREET_SPEED = 18;
const SPEAK_SPEED = 38;
const ANSWER_SPEED = 20;

export function ChatDemo({ chat }: { chat: Dict["gestoria"]["chat"] }) {
  const { conversations, quickReplies } = chat;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("greeting");
  const [chars, setChars] = useState(0);

  const { question, answer, result } = conversations[index];

  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number, fn: () => void) => setTimeout(fn, instant ? 0 : ms);
    let id: ReturnType<typeof setTimeout>;

    if (phase === "greeting") {
      if (chars < chat.greeting.length) id = wait(GREET_SPEED, () => setChars((c) => c + 1));
      else
        id = wait(700, () => {
          setChars(0);
          setPhase("speaking");
        });
    } else if (phase === "speaking") {
      if (chars < question.length) id = wait(SPEAK_SPEED, () => setChars((c) => c + 1));
      else id = wait(600, () => setPhase("sent"));
    } else if (phase === "sent") {
      id = wait(500, () => {
        setChars(0);
        setPhase("thinking");
      });
    } else if (phase === "thinking") {
      id = wait(1200, () => setPhase("answering"));
    } else if (phase === "answering") {
      if (chars < answer.length) id = wait(ANSWER_SPEED, () => setChars((c) => c + 1));
      else id = wait(3200, () => setPhase("pause"));
    } else {
      id = wait(300, () => {
        setChars(0);
        setIndex((i) => (i + 1) % conversations.length);
        setPhase("speaking");
      });
    }
    return () => clearTimeout(id);
  }, [phase, chars, question.length, answer.length, conversations.length, chat.greeting.length]);

  const speaking = phase === "speaking";
  const greeting = phase === "greeting";
  const showUser = phase === "sent" || phase === "thinking" || phase === "answering";

  return (
    <div className="mx-auto flex h-[36rem] w-full max-w-md flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-2xl shadow-brand/20">
      <div className="relative flex items-center gap-4 overflow-hidden bg-linear-to-r from-brand to-brand-glow px-5 py-4 text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shimmer bg-linear-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden"
        />
        <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-brand">
          <Sparkles className="size-5" />
        </div>
        <div className="relative">
          <p className="text-sm font-bold tracking-widest uppercase">{chat.title}</p>
          <p className="text-xs text-white/80">{chat.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-hidden px-5 py-6 text-[0.95rem] bg-brand-soft/45">
        <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5 px-4 py-3">
          {greeting ? chat.greeting.slice(0, chars) : chat.greeting}
          {greeting && <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />}
        </div>
        {speaking && (
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((q) => (
              <span key={q} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm ring-1 ring-black/5">
                {q}
              </span>
            ))}
          </div>
        )}
        {showUser && (
          <div className="ml-auto flex max-w-[85%] items-center gap-2 rounded-2xl rounded-br-sm bg-brand-soft px-4 py-2.5">
            <Mic className="size-4 shrink-0 text-muted-foreground" />
            {question}
          </div>
        )}
        {phase === "thinking" && (
          <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5 px-4 py-3.5">
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
          </div>
        )}
        {phase === "answering" && (
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5 px-4 py-2.5">
            {answer.slice(0, chars)}
            {chars < answer.length && (
              <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />
            )}
          </div>
        )}
        {phase === "answering" && chars >= answer.length && (
          <div className="flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="size-3.5" /> {result}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t px-4 py-4">
        <div className="flex min-h-12 flex-1 items-center gap-3 rounded-full border bg-background px-4">
          {speaking ? (
            <>
              <span className="flex-1 py-2 text-sm">
                {question.slice(0, chars)}
                <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />
              </span>
              <Waveform className="h-6 w-16 shrink-0 scale-y-50" />
            </>
          ) : (
            <span className="text-sm text-muted-foreground">{chat.placeholder}</span>
          )}
        </div>
        <div className="relative">
          {speaking && <span className="absolute inset-0 animate-ring rounded-full bg-brand/30 motion-reduce:hidden" />}
          <div
            className={cn(
              "relative flex size-12 items-center justify-center rounded-full",
              speaking ? "bg-brand-soft text-brand" : "border text-muted-foreground",
            )}
          >
            {speaking ? <Mic className="size-5" /> : <SendHorizontal className="size-5" />}
          </div>
        </div>
      </div>
    </div>
  );
}
