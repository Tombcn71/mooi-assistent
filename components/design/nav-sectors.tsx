"use client";

import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homeCopy } from "@/lib/i18n/home";
import { Link, useLang } from "./link";

/** "Para quién" in the menu, with the sectors as a dropdown. */
export function NavSectors({ onNavigate }: { onNavigate?: () => void }) {
  const lang = useLang() as Locale;
  const copy = homeCopy[lang] ?? homeCopy.es;
  const label = copy.nav.find((item) => item.id === "para-quien")?.label ?? "Para quién";
  return (
    <div className="nav-dropdown">
      <button type="button" className="nav-dropdown-trigger" aria-haspopup="true">
        {label}
        <ChevronDown size={12} />
      </button>
      <div className="nav-dropdown-menu">
        {copy.sectors.items.map((sector) => (
          <Link key={sector.slug} to={`/${sector.slug}`} onClick={onNavigate}>
            {sector.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
