import type { ReactNode } from "react";
import { SaasLayout } from "@/components/design/saas-layout";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SaasLayout>{children}</SaasLayout>
    </div>
  );
}
