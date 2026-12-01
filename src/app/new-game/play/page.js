import Link from "next/link";
import NewGameBoard from "../../../components/NewGameBoard";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/new-game/play",
    title: "The Hexagon Color Match Game | Five Hearts",
    description:
      "Memorize a wave of metallic colors, then match the neighboring hexagon triangles to score points.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function NewGamePlayPage() {
  return (
    <main className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#090A0F] px-3 py-3 text-white sm:px-6 sm:py-4">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-violet" />

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-2">
          <Link
            className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-400 hover:text-white"
            href="/new-game/rules"
          >
            ← Back to rules
          </Link>
          <span className="rounded-full border border-cyan-300/70 bg-cyan-400/10 px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]">
            The Hexagon
          </span>
        </header>

        <section className="flex min-h-0 flex-1 items-center justify-center py-2">
          <div className="flex h-full min-h-0 w-full items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/50 px-2 py-2 sm:px-4">
            <NewGameBoard />
          </div>
        </section>
      </div>
    </main>
  );
}
