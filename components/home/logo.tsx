import Link from "next/link";
import { MessageSquare } from "lucide-react";

export function Logo({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="brand" aria-label={label}>
      <span className="brand-icon">
        <MessageSquare size={23} strokeWidth={2.1} />
        <span />
      </span>
      <span>
        klerk<span className="brand-ai">IA</span>
        <span className="brand-period">.</span>
      </span>
    </Link>
  );
}
