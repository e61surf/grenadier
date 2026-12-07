import type { ReactNode } from "react";

export function PortalMain({ children }: { children: ReactNode }) {
  return (
    <main id="content" className="page-shell shell">
      {children}
    </main>
  );
}
