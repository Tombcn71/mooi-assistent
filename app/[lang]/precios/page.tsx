import type { Metadata } from "next";
import { Page } from "@/components/design/pages/precios";

export const metadata: Metadata = {
  title: "Precios y planes — Klerk IA",
  description: "Compara los planes de Klerk IA, el asistente digital para tu web.",
};

export default function PreciosPage() {
  return <Page />;
}
