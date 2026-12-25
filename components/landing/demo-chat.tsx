"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Mic, SendHorizontal, Sparkles, X } from "lucide-react";
import { getRecognition, type Recognition } from "@/lib/speech";
import { speechLocales, type Dict, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { VoiceBars } from "./voice-bars";
import { Waveform } from "./waveform";
import { parsePriceList } from "@/lib/demo/price";

type Message = { role: "user" | "assistant"; text: string };

const TYPE_SPEED = 14;

export function DemoChat({
  name,
  greeting,
  quickReplies,
  knowledge,
  lang,
  labels,
}: {
  name: string;
  greeting: string;
  quickReplies: string[];
  knowledge: string;
  lang: Locale;
  labels: Dict["demo"]["chat"];
}) {
  const [open, setOpen] = useState(false);
  // First time the chat opens, the mic pulses softly (a few seconds) so people notice they can talk.
  const [micHint, setMicHint] = useState<"idle" | "on" | "done">("idle");
  const [bubblesHidden, setBubblesHidden] = useState(false);
  const [mobileBubbles, setMobileBubbles] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [chars, setChars] = useState(0);
  const [input, setInput] = useState("");
  const [choices, setChoices] = useState<string[]>([]);
  const [listening, setListening] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const recognition = useRef<Recognition | null>(null);
  const canListen = useSyncExternalStore(
    () => () => {},
    () => Boolean(getRecognition()),
    () => false,
  );

  useEffect(() => {
    if (micHint !== "on") return;
    const id = setTimeout(() => setMicHint("done"), 9000);
    return () => clearTimeout(id);
  }, [micHint]);

  useEffect(() => {
    if (pending === null) return;
    if (chars < pending.length) {
      const id = setTimeout(() => setChars((c) => c + 1), TYPE_SPEED);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: pending }]);
      setPending(null);
      setChars(0);
    }, 150);
    return () => clearTimeout(id);
  }, [pending, chars]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, thinking, chars, open]);

  useEffect(() => () => recognition.current?.stop(), []);

  async function ask(question: string, base: Message[]) {
    const convo = [...base, { role: "user" as const, text: question }];
    setMessages(convo);
    setChoices([]);
    setThinking(true);
    let reply = labels.error;
    try {
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          knowledge,
          messages: convo.slice(1).map((m) => ({ role: m.role, content: m.text })),
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { text?: string; choices?: string[] };
        reply = json.text || reply;
        setChoices(Array.isArray(json.choices) ? json.choices : []);
      }
    } catch {
      // keep the friendly error reply
    }
    setThinking(false);
    setChars(0);
    setPending(reply);
  }

  function openChat(question?: string) {
    setOpen(true);
    setMicHint((h) => (h === "idle" ? "on" : h));
    if (messages.length > 0 || pending !== null) {
      // Reopened after closing: keep the conversation; a bubble click asks that question.
      if (question && !busy) void ask(question, messages);
      return;
    }
    if (question) {
      // Opened from a bubble: the greeting is already there, go straight to the answer.
      const base: Message[] = [{ role: "assistant", text: greeting }];
      setMessages(base);
      void ask(question, base);
    } else {
      setChars(0);
      setPending(greeting);
    }
  }

  function chooseChip(q: string) {
    if (messages.length === 0 && pending !== null) {
      // The greeting is still being typed: show it in full and go straight to the question.
      const base: Message[] = [{ role: "assistant", text: greeting }];
      setPending(null);
      setChars(0);
      setMessages(base);
      void ask(q, base);
      return;
    }
    submit(q);
  }

  function submit(text = input) {
    setMicHint("done");
    const q = text.trim();
    if (!q || thinking || pending !== null) return;
    setInput("");
    void ask(q, messages);
  }

  function toggleMic() {
    setMicHint("done");
    if (listening) {
      recognition.current?.stop();
      return;
    }
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = speechLocales[lang];
    rec.interimResults = true;
    // Keep listening through short pauses; stop only after a real silence (or when the mic is tapped again).
    rec.continuous = true;
    let finalText = "";
    let silence: ReturnType<typeof setTimeout> | undefined;
    const armSilence = () => {
      clearTimeout(silence);
      silence = setTimeout(() => rec.stop(), 3000);
    };
    rec.onresult = (e) => {
      finalText = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join("");
      setInput(finalText);
      armSilence();
    };
    rec.onend = () => {
      clearTimeout(silence);
      setListening(false);
      if (finalText.trim()) submit(finalText);
    };
    rec.onerror = () => {
      clearTimeout(silence);
      setListening(false);
    };
    recognition.current = rec;
    setListening(true);
    rec.start();
    armSilence();
  }

  const busy = thinking || pending !== null;
  const showChips = !messages.some((m) => m.role === "user") && !thinking;
  // A business with a price list gets a pill that says what the chat offers, not just "help".
  const hasPrices = parsePriceList(knowledge).items.length >= 3;
  const showTip = canListen && showChips && !listening;
  const fresh = messages.length === 0 && pending === null;

  if (!open) {
    return (
      <>
      <div className="fixed right-6 bottom-6 z-[70] hidden flex-col items-end gap-3 md:flex">
        {!bubblesHidden && quickReplies.map((q, i) => (
          <button
            key={q}
            onClick={() => openChat(q)}
            className={cn(
              "animate-in fade-in slide-in-from-bottom-3 w-72 max-w-[80vw] rounded-2xl bg-white px-4 py-2.5 text-left text-[0.95rem] text-ink shadow-lg ring-1 ring-black/5 transition duration-500 [animation-fill-mode:backwards] hover:brightness-95",
              fresh && i === 0 && "[animation-delay:1200ms]",
              fresh && i === 1 && "[animation-delay:1400ms]",
              fresh && i === 2 && "[animation-delay:1600ms]",
              fresh && i >= 3 && "[animation-delay:1800ms]",
            )}
          >
            {q}
          </button>
        ))}
        {!bubblesHidden && (
          <button
            onClick={() => setBubblesHidden(true)}
            aria-label={labels.close}
            className={cn(
              "animate-in fade-in flex size-9 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-black/10 transition duration-500 [animation-fill-mode:backwards] hover:bg-(--demo-soft)",
              fresh && "[animation-delay:1900ms]",
            )}
          >
            <X className="size-5" />
          </button>
        )}
        <div
          className={cn(
            "animate-in fade-in zoom-in-50 duration-500 [animation-fill-mode:backwards]",
            fresh && "[animation-delay:1000ms]",
          )}
        >
          <button
            onClick={() => openChat()}
            aria-label={labels.open}
            className="flex size-16 items-center justify-center rounded-3xl bg-(--demo-brand) text-(--demo-on) shadow-xl shadow-black/25 transition hover:scale-105 md:size-20 md:animate-wiggle motion-reduce:animate-none"
          >
            <VoiceBars className="h-7 md:h-9" />
          </button>
        </div>
      </div>

        {/* Phone: a small pill at the bottom centre; a tap brings out the bubbles, aligned in one column. */}
        <div className="fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 flex-col items-center gap-2.5 md:hidden">
          {mobileBubbles &&
            quickReplies.map((q, i) => (
              <button
                key={q}
                onClick={() => {
                  setMobileBubbles(false);
                  openChat(q);
                }}
                className={cn(
                  "animate-in fade-in slide-in-from-bottom-8 w-[min(20rem,calc(100vw-2rem))] rounded-2xl bg-white px-4 py-3 text-left text-[0.95rem] text-ink shadow-lg ring-1 ring-black/5 duration-300 [animation-fill-mode:backwards] active:brightness-95",
                  // the bubble closest to the pill rises first, the others follow straight up
                  quickReplies.length - 1 - i === 0 && "[animation-delay:0ms]",
                  quickReplies.length - 1 - i === 1 && "[animation-delay:70ms]",
                  quickReplies.length - 1 - i === 2 && "[animation-delay:140ms]",
                  quickReplies.length - 1 - i >= 3 && "[animation-delay:210ms]",
                )}
              >
                {q}
              </button>
            ))}
          <button
            onClick={() => (fresh ? setMobileBubbles((v) => !v) : openChat())}
            aria-label={labels.open}
            className="animate-in fade-in zoom-in-75 relative flex items-center gap-2.5 overflow-hidden rounded-full bg-(--demo-brand) px-5 py-3.5 font-semibold whitespace-nowrap text-(--demo-on) shadow-xl shadow-black/25 duration-500 [animation-delay:1000ms] [animation-fill-mode:backwards]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/50 to-transparent motion-reduce:hidden"
            />
            {mobileBubbles ? <X className="relative size-5" /> : <VoiceBars className="relative h-5" />}
            <span className="relative">{hasPrices ? labels.pillPrice : labels.pill}</span>
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 fixed inset-x-3 bottom-3 z-[70] flex h-[78dvh] max-h-[40rem] flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-2xl shadow-black/30 duration-300 md:inset-x-auto md:right-6 md:bottom-6 md:h-[36rem] md:w-[26rem]">
      <div className="relative flex items-center gap-4 overflow-hidden bg-linear-to-r from-(--demo-brand) to-(--demo-light) px-5 py-4 text-(--demo-on)">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shimmer bg-linear-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden"
        />
        <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-(--demo-brand)">
          <Sparkles className="size-5" />
        </div>
        <div className="relative min-w-0 flex-1">
          <p className="truncate text-lg leading-tight font-bold">{labels.ask}</p>
          <p className="truncate text-xs opacity-80">
            {labels.titlePrefix} · {name}
          </p>
        </div>
        <button
          onClick={() => setOpen(false)}
          aria-label={labels.close}
          className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/35"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-5 text-[0.95rem] bg-(--demo-soft)/45">
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[88%] rounded-2xl px-4 py-2.5 whitespace-pre-line",
              m.role === "user" ? "ml-auto rounded-br-sm bg-(--demo-soft)" : "rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5",
            )}
          >
            {m.text}
          </div>
        ))}
        {thinking && (
          <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5 px-4 py-3.5">
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
            <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
          </div>
        )}
        {pending !== null && (
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white shadow-sm ring-1 ring-black/5 px-4 py-2.5 whitespace-pre-line">
            {pending.slice(0, chars)}
            <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />
          </div>
        )}
        {choices.length > 0 && pending === null && !thinking && (
          <div className="flex flex-wrap gap-2">
            {choices.map((c) => (
              <button
                key={c}
                onClick={() => submit(c)}
                className="animate-in fade-in slide-in-from-bottom-1 rounded-full bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-(--demo-soft)"
              >
                {c}
              </button>
            ))}
          </div>
        )}
        {showChips && (
          <div className="flex flex-wrap gap-2">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => chooseChip(q)}
                className="animate-in fade-in slide-in-from-bottom-1 rounded-full bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-(--demo-soft)"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {showTip && (
        <p className="flex items-center justify-center gap-2 border-t px-4 pt-3 text-center text-sm text-muted-foreground">
          <Mic className="size-4 shrink-0 text-(--demo-brand)" />
          {labels.micTip}
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className={cn("flex items-center gap-2 px-3 py-3 md:gap-2", !showTip && "border-t")}
      >
        <div className="flex min-h-12 min-w-0 flex-1 items-center gap-2 rounded-full border bg-background px-4 md:min-h-14 md:px-5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={listening ? labels.listening : labels.placeholder}
            disabled={busy}
            className="h-11 w-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:h-12"
          />
          {listening && <Waveform className="h-6 w-14 shrink-0 scale-y-50" />}
        </div>
        {canListen && (
          <button
            type="button"
            onClick={toggleMic}
            aria-label={labels.mic}
            className="relative flex size-12 shrink-0 items-center justify-center rounded-full border-2 md:size-14 border-(--demo-brand)/40 text-(--demo-brand) hover:bg-(--demo-soft)"
          >
            {listening && <span className="absolute inset-0 animate-ring rounded-full bg-(--demo-brand)/30 motion-reduce:hidden" />}
            {micHint === "on" && !listening && (
              <span className="absolute inset-0 animate-ring rounded-full bg-(--demo-brand)/40 motion-reduce:hidden" />
            )}
            <Mic className="relative size-6" />
          </button>
        )}
        <button
          type="submit"
          aria-label={labels.send}
          disabled={busy || !input.trim()}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--demo-brand) text-(--demo-on) disabled:opacity-40 md:size-12"
        >
          <SendHorizontal className="size-5" />
        </button>
      </form>
    </div>
  );
}
