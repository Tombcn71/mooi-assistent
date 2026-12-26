"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle2, Mic, SendHorizontal, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { homeCopy } from "@/lib/i18n/home";
import { pricingKnowledge } from "@/lib/pricing";
import { localePath } from "@/lib/i18n/path";
import { speechLocales, type Dict, type Locale } from "@/lib/i18n";
import { Waveform } from "./waveform";

type Item = Dict["widget"]["items"][number];
type Message = { role: "user" | "assistant"; text: string; result?: string };

type RecognitionEvent = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;

const TYPE_SPEED = 18;

function getRecognition(): RecognitionCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const g = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return g.SpeechRecognition ?? g.webkitSpeechRecognition;
}

export function ChatWidget({ t, lang }: { t: Dict; lang: Locale }) {
  const w = t.widget;
  const [open, setOpen] = useState(false);
  // First time the chat opens, the mic pulses softly (a few seconds) so people notice they can talk.
  const [micHint, setMicHint] = useState<"idle" | "on" | "done">("idle");
  const [mobileSuggest, setMobileSuggest] = useState(false);
  // On a big screen (laptop/desktop) the suggestions are open from the start; on a phone or tablet they wait for a tap.
  useEffect(() => {
    const big = window.matchMedia("(min-width: 1024px)");
    const sync = () => setMobileSuggest(big.matches);
    const id = setTimeout(sync, 0);
    big.addEventListener("change", sync); // also when the window is resized or the phone is turned
    return () => {
      clearTimeout(id);
      big.removeEventListener("change", sync);
    };
  }, []);
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [pending, setPending] = useState<{ text: string; result?: string; choices?: string[] } | null>(null);
  // Follow-up options under the last answer (tap to continue the conversation).
  const [choices, setChoices] = useState<string[]>([]);
  const [chars, setChars] = useState(0);
  const [queued, setQueued] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const canListen = useSyncExternalStore(
    () => () => {},
    () => Boolean(getRecognition()),
    () => false,
  );
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const recognition = useRef<Recognition | null>(null);

  useEffect(() => {
    if (micHint !== "on") return;
    const id = setTimeout(() => setMicHint("done"), 9000);
    return () => clearTimeout(id);
  }, [micHint]);

  useEffect(() => {
    return () => {
      clearTimeout(timer.current);
      recognition.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (!pending) return;
    if (chars < pending.text.length) {
      const id = setTimeout(() => setChars((c) => c + 1), TYPE_SPEED);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setMessages((m) => [...m, { role: "assistant", text: pending.text, result: pending.result }]);
      setChoices(pending.choices ?? []);
      setPending(null);
      setChars(0);
      // A bubble was clicked while the greeting was still being typed: ask it right after.
      if (queued) {
        setQueued(null);
        ask(queued);
      }
    }, 150);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending, chars]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, thinking, chars, open]);

  // Everything Klerk IA's assistant may talk about: the copy of the page itself.
  function knowledge() {
    const c = c0;
    const parts = [
      `Klerk IA: ${c.hero.titleA} ${c.hero.titleB} ${c.hero.titleC} ${c.hero.body}`,
      ...c.features.cards.map((f) => `${f.titleA} ${f.titleB} ${f.body}`),
      `${c.how.titleA} ${c.how.titleB}: ${c.how.steps.map((s) => `${s.title} - ${s.body}`).join(" ")}`,
      `${c.dashboard.titleA} ${c.dashboard.titleB} ${c.dashboard.body}`,
      ...c.sectors.items.map((s) => `${s.name}: ${s.title} ${s.body} ${s.examples.join("; ")}.`),
      ...c.faq.items.map((f) => `${f.q} ${f.a}`),
      pricingKnowledge(),
      "Klerk funciona para cualquier negocio con web, por ejemplo gestorías, consultorías, centros de formación, inmobiliarias e instaladores.",
      "Los visitantes escriben en su propio idioma, por ejemplo español, inglés, catalán, francés o árabe, y reciben la respuesta en ese mismo idioma. Hablar (voz) funciona en el idioma de la web.",
    ];
    return parts.join("\n").slice(0, 9000);
  }

  const c0 = homeCopy[lang];

  function ask(question: string) {
    const match = w.items.find((i: Item) => i.question.toLowerCase() === question.trim().toLowerCase());
    const history = [...messages, { role: "user" as const, text: question }];
    setMessages(history);
    setChoices([]);
    setThinking(true);
    if (match) {
      // The bubbles have set answers (instant, with a result label).
      timer.current = setTimeout(() => {
        setThinking(false);
        setChars(0);
        setPending({ text: match.answer, result: match.result, choices: match.choices });
      }, 900);
      return;
    }
    // Anything typed or spoken gets a real answer.
    void (async () => {
      let text = t.demo.chat.error;
      let next: string[] = [];
      try {
        const res = await fetch("/api/demo/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            name: "Klerk IA",
            kind: "self",
            knowledge: knowledge(),
            messages: history.filter((m, i) => !(i === 0 && m.role === "assistant")).map((m) => ({ role: m.role, content: m.text })),
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as { text?: string; choices?: string[] };
          text = json.text || text;
          next = Array.isArray(json.choices) ? json.choices : [];
        }
      } catch {
        // keep the friendly error text
      }
      setThinking(false);
      setChars(0);
      setPending({ text, choices: next });
    })();
  }

  /** A tapped follow-up option: "see it on your website" goes to the URL field, the rest continues the conversation. */
  function chooseFollowUp(choice: string) {
    if (choice === c0.hero.urlButton) {
      setOpen(false);
      const field = document.querySelector<HTMLInputElement>("#website-demo input");
      if (field) {
        field.scrollIntoView({ block: "center", behavior: "smooth" });
        setTimeout(() => field.focus({ preventScroll: true }), 400);
      } else {
        window.location.assign(localePath(lang, "#website-demo"));
      }
      return;
    }
    ask(choice);
  }

  function openChat(question?: string) {
    setOpen(true);
    setMobileSuggest(false);
    setMicHint((h) => (h === "idle" ? "on" : h));
    if (messages.length > 0 || pending) {
      // Reopened: keep the conversation.
      if (question && !thinking && !pending) ask(question);
      return;
    }
    // First open: the greeting is typed out; a clicked bubble is asked right after it.
    setChars(0);
    setPending({ text: w.greeting });
    if (question) setQueued(question);
  }

  function chooseChip(item: Item) {
    if (messages.length === 0 && pending) {
      // Greeting still typing: show it in full and go straight to the question.
      setPending(null);
      setChars(0);
      setQueued(null);
      setMessages([{ role: "assistant", text: w.greeting }]);
    }
    ask(item.question);
  }

  function submit(text = input) {
    setMicHint("done");
    const q = text.trim();
    if (!q || thinking || pending) return;
    setInput("");
    ask(q);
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
    let finalText = "";
    rec.onresult = (e) => {
      const parts = Array.from(e.results as ArrayLike<ArrayLike<{ transcript: string }>>);
      finalText = parts.map((r) => r[0].transcript).join("");
      setInput(finalText);
    };
    rec.onend = () => {
      setListening(false);
      if (finalText.trim()) submit(finalText);
    };
    rec.onerror = () => setListening(false);
    recognition.current = rec;
    setListening(true);
    rec.start();
  }

  const busy = thinking || Boolean(pending);
  const showSuggestions = !open && mobileSuggest;

  return (
    <>
      {showSuggestions && (
        <div
          className={cn(
            "fixed bottom-20 left-1/2 z-40 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col items-center gap-2.5 md:right-5 md:bottom-[5.5rem] md:left-auto md:translate-x-0 md:items-end md:gap-2",
          )}
        >
          {w.items.map((item: Item) => (
            <button
              key={item.question}
              onClick={() => openChat(item.question)}
              className="animate-in fade-in slide-in-from-bottom-2 w-fit max-w-[min(20rem,calc(100vw-2rem))] rounded-2xl bg-white px-4 py-2.5 text-left text-sm text-ink shadow-[0_10px_28px_-8px_rgba(12,60,50,0.38),0_3px_8px_rgba(12,60,50,0.12)] ring-1 ring-black/5 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-8px_rgba(12,60,50,0.45),0_4px_10px_rgba(12,60,50,0.14)] transition hover:bg-brand-soft"
            >
              {item.question}
            </button>
          ))}
          <button
            onClick={() => setMobileSuggest(false)}
            aria-label={w.close}
            className="flex size-8 items-center justify-center rounded-full bg-white text-ink/70 md:size-7 shadow-[0_6px_16px_-4px_rgba(12,60,50,0.35)] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>
      )}

      {!open && (
        <>
          <button
            onClick={() => setMobileSuggest((v) => !v)}
            aria-label={w.open}
            aria-expanded={mobileSuggest}
            className={cn(
              "fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 overflow-hidden rounded-full bg-primary px-6 py-3.5 font-semibold whitespace-nowrap text-primary-foreground shadow-[0_16px_34px_-8px_rgba(12,60,50,0.6),0_5px_12px_rgba(12,60,50,0.28)] ring-1 ring-black/10 hover:shadow-[0_20px_40px_-8px_rgba(12,60,50,0.7),0_6px_14px_rgba(12,60,50,0.3)] transition hover:scale-105 md:flex",
            )}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/50 to-transparent motion-reduce:hidden"
            />
            <Sparkles className="relative size-5" />
            <span className="relative">{w.pill}</span>
          </button>
          <button
            onClick={() => setMobileSuggest((v) => !v)}
            className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 overflow-hidden rounded-full bg-primary px-6 py-3.5 font-semibold whitespace-nowrap text-primary-foreground shadow-[0_16px_34px_-8px_rgba(12,60,50,0.6),0_5px_12px_rgba(12,60,50,0.28)] ring-1 ring-black/10 hover:shadow-[0_20px_40px_-8px_rgba(12,60,50,0.7),0_6px_14px_rgba(12,60,50,0.3)] md:hidden"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-linear-to-r from-transparent via-white/50 to-transparent motion-reduce:hidden"
            />
            <Sparkles className="relative size-5" />
            <span className="relative">{w.pill}</span>
          </button>
        </>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex h-dvh flex-col overflow-hidden bg-card text-card-foreground md:inset-auto md:bottom-4 md:right-4 md:h-[34rem] md:w-96 md:rounded-3xl md:border md:shadow-2xl md:shadow-black/20">
          <div className="relative flex items-center gap-4 overflow-hidden bg-primary px-5 py-4 text-primary-foreground">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shimmer bg-linear-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden"
            />
            <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-brand">
              <Sparkles className="size-5" />
            </div>
            <div className="relative flex-1">
              <p className="text-sm font-bold tracking-widest uppercase">{w.title}</p>
              <p className="text-xs text-white/80">{w.subtitle}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label={w.close}
              className="relative rounded-full p-1.5 text-white/90 hover:bg-white/15"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-3 overflow-y-auto bg-white px-5 py-5 text-[0.95rem]">
            {messages.map((m, i) => (
              <div key={i} className={cn("flex flex-col gap-2", m.role === "user" && "items-end")}>
                <div
                  className={cn(
                    "max-w-[88%] rounded-2xl px-4 py-2.5",
                    m.role === "user" ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-[#eef1f1]",
                  )}
                >
                  {m.text}
                </div>
                {m.result && (
                  <div
                    role="img"
                    aria-label={m.result}
                    title={m.result}
                    className="flex size-6 items-center justify-center rounded-full bg-brand-soft text-primary"
                  >
                    <CheckCircle2 className="size-4" />
                  </div>
                )}
              </div>
            ))}
            {thinking && (
              <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-[#eef1f1] px-4 py-3.5">
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
              </div>
            )}
            {pending && (
              <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-[#eef1f1] px-4 py-2.5">
                {pending.text.slice(0, chars)}
                <span className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-blink bg-foreground" />
              </div>
            )}
            {!messages.some((m) => m.role === "user") && !thinking && !pending && !queued && (
              <div className="flex flex-wrap gap-2">
                {w.items.map((item: Item) => (
                  <button
                    key={item.question}
                    onClick={() => chooseChip(item)}
                    className="animate-in fade-in slide-in-from-bottom-1 rounded-full bg-white px-3.5 py-1.5 text-sm text-ink shadow-sm ring-1 ring-black/5 transition hover:bg-brand-soft"
                  >
                    {item.question}
                  </button>
                ))}
                <button
                  onClick={() => inputRef.current?.focus()}
                  className="animate-in fade-in slide-in-from-bottom-1 rounded-full border border-dashed border-foreground/30 px-3.5 py-1.5 text-sm text-muted-foreground transition hover:border-foreground/50 hover:text-foreground"
                >
                  {w.other}
                </button>
              </div>
            )}
            {choices.length > 0 && !pending && !thinking && (
              <div className="flex flex-wrap gap-2">
                {choices.map((c) => (
                  <button
                    key={c}
                    onClick={() => chooseFollowUp(c)}
                    className={cn(
                      "animate-in fade-in slide-in-from-bottom-1 rounded-full px-3.5 py-1.5 text-sm shadow-sm ring-1 ring-black/5 transition",
                      c === c0.hero.urlButton ? "bg-primary text-primary-foreground hover:brightness-110" : "bg-white text-ink hover:bg-brand-soft",
                    )}
                  >
                    {c}
                  </button>
                ))}
                <button
                  onClick={() => inputRef.current?.focus()}
                  className="animate-in fade-in slide-in-from-bottom-1 rounded-full border border-dashed border-foreground/30 px-3.5 py-1.5 text-sm text-muted-foreground transition hover:border-foreground/50 hover:text-foreground"
                >
                  {w.other}
                </button>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex items-center gap-2 border-t px-3 py-3"
          >
            <div className="flex min-h-11 flex-1 items-center gap-2 rounded-full border bg-background px-4">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? w.listening : w.placeholder}
                disabled={busy}
                className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              {listening && <Waveform className="h-6 w-14 shrink-0 scale-y-50" />}
            </div>
            {canListen && (
              <button
                type="button"
                onClick={toggleMic}
                aria-label={w.mic}
                className="relative flex size-11 shrink-0 items-center justify-center rounded-full border text-muted-foreground hover:text-foreground"
              >
                {listening && <span className="absolute inset-0 animate-ring rounded-full bg-brand/30 motion-reduce:hidden" />}
            {micHint === "on" && !listening && (
              <span className="absolute inset-0 animate-ring rounded-full bg-brand/40 motion-reduce:hidden" />
            )}
                <Mic className={cn("relative size-5", listening && "text-brand")} />
              </button>
            )}
            <button
              type="submit"
              aria-label={w.send}
              disabled={busy || !input.trim()}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
            >
              <SendHorizontal className="size-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
