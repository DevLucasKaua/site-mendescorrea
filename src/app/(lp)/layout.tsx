import type { ReactNode } from "react";

/**
 * As landing pages preservam a identidade original (paper/ink/gold,
 * Playfair + Jost). A classe lp-scope troca os tokens de fonte e cor
 * definidos no globals.css apenas dentro deste grupo de rotas.
 */
export default function LpLayout({ children }: { children: ReactNode }) {
  return <div className="lp-scope bg-paper text-ink">{children}</div>;
}
