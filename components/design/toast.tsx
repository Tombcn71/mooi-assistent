"use client";

import { useSyncExternalStore } from "react";
import { Check, X } from "lucide-react";

type Toast = { id: number; text: string; kind: "ok" | "error" };

// A tiny store: any component can call toast(); the Toaster in the dashboard layout shows it.
let items: Toast[] = [];
let next = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const EMPTY: Toast[] = [];

export function toast(text: string, kind: "ok" | "error" = "ok") {
  const id = next++;
  items = [...items, { id, text, kind }].slice(-3);
  emit();
  setTimeout(() => {
    items = items.filter((t) => t.id !== id);
    emit();
  }, kind === "error" ? 6000 : 3500);
}

export function Toaster() {
  const list = useSyncExternalStore(subscribe, () => items, () => EMPTY);
  return (
    <div className="toaster" aria-live="polite">
      {list.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`} role={t.kind === "error" ? "alert" : "status"}>
          {t.kind === "ok" ? <Check size={18} /> : <X size={18} />}
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}
