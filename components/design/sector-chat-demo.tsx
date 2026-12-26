"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Mic, SendHorizontal, Sparkles } from "lucide-react";
import type { IntakeTurn } from "./sector-data";

type Lead = { title: string; rows: readonly (readonly [string, string])[]; status: string };

const SPEAK_SPEED = 32;
const TYPE_SPEED = 14;

/**
 * Looping demo of a complete intake conversation. The visitor "speaks" each message into the field
 * (microphone active), Klerk types its answers, and at the end the request is passed on to the office.
 */
export function SectorChatDemo({
  turns,
  lead,
  placeholder = "Escribe o toca el micrófono…",
}: {
  turns: readonly IntakeTurn[];
  lead: Lead;
  placeholder?: string;
}) {
  const [shown, setShown] = useState<IntakeTurn[]>([]);
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(0);
  // Klerk opens the conversation: it shows the typing dots first, then types its introduction.
  const firstStep = turns[0]?.from === "klerk" ? "think" : "type";
  const [step, setStep] = useState<"type" | "think">(firstStep);
  const [leadShown, setLeadShown] = useState(false);
  const body = useRef<HTMLDivElement>(null);

  const turn = turns[index];
  const finished = index >= turns.length;
  const visitorTurn = turn?.from === "visitor";

  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms: number, fn: () => void) => setTimeout(fn, instant ? 0 : ms);
    let id: ReturnType<typeof setTimeout>;
    if (finished) {
      if (!leadShown) id = wait(500, () => setLeadShown(true));
      else
        id = wait(7000, () => {
          setShown([]);
          setLeadShown(false);
          setIndex(0);
          setChars(0);
          setStep(firstStep);
        });
    } else if (turn) {
      if (step === "think") {
        id = wait(900, () => setStep("type"));
      } else if (step === "type") {
        if (chars < turn.text.length) {
          id = wait(visitorTurn ? SPEAK_SPEED : TYPE_SPEED, () => setChars((c) => c + 1));
        } else {
          id = wait(visitorTurn ? 600 : 1400, () => {
            setShown((s) => [...s, turn]);
            setIndex((i) => i + 1);
            setChars(0);
            const next = turns[index + 1];
            setStep(next && next.from === "klerk" ? "think" : "type");
          });
        }
      }
    }
    return () => clearTimeout(id);
  }, [index, chars, step, finished, leadShown, turn, visitorTurn, turns, firstStep]);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" });
  }, [shown.length, chars, step, leadShown]);

  const speaking = !finished && visitorTurn && step === "type";
  const klerkTyping = !finished && !visitorTurn;

  return (
    <>
      <div className="sector-conversation-body intake" ref={body}>
        <span className="sr-only">{turns.map((t) => t.text).join(" ")}</span>
        {shown.map((t, i) => (
          <p key={i} className={t.from === "visitor" ? "sector-visitor" : "sector-answer"} aria-hidden="true">
            {t.text}
          </p>
        ))}
        {klerkTyping && turn && (
          <p className="sector-answer" aria-hidden="true">
            {step === "think" ? (
              <span className="typing-dots">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <>
                {turn.text.slice(0, chars)}
                <b className="typing-caret" />
              </>
            )}
          </p>
        )}
        {leadShown && (
          <div className="sector-lead">
            <div className="sector-lead-title">
              <Sparkles size={15} /> {lead.title}
            </div>
            <dl>
              {lead.rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <span className="sector-lead-status">
              <Check size={13} /> {lead.status}
            </span>
          </div>
        )}
      </div>
      <div className="sector-chat-input" aria-hidden="true">
        <div className={speaking ? "sector-chat-field is-active" : "sector-chat-field"}>
          {speaking && turn ? (
            <>
              {turn.text.slice(0, chars)}
              <b className="typing-caret" />
            </>
          ) : (
            <span className="placeholder">{placeholder}</span>
          )}
        </div>
        <span className={speaking ? "sector-mic listening" : "sector-mic"}>
          <Mic size={16} />
        </span>
        <span className="sector-send">
          <SendHorizontal size={15} />
        </span>
      </div>
    </>
  );
}
