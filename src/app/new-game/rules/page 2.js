import Link from "next/link";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/new-game/rules",
    title: "How to Play The Hexagon | Five Hearts",
    description:
      "Learn the color-matching, heart, scoring, and level progression rules for The Hexagon.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

const RULES = [
  {
    number: "01",
    title: "Memorize the color wave",
    description:
      "Watch the center hexagon carefully as its colored triangles reveal one by one, then return to silver.",
    accent: "text-cyan-300",
  },
  {
    number: "02",
    title: "Find the matching neighbors",
    description:
      "The six triangles touching the center reveal together. Click only the ones whose colors match their neighboring center triangles.",
    accent: "text-fuchsia-300",
  },
  {
    number: "03",
    title: "Protect your hearts",
    description:
      "Each correct match earns points and turns its hexagon green. A wrong pick costs one heart, turns that hexagon red, and restarts the same round with a new pattern.",
    accent: "text-rose-300",
  },
  {
    number: "04",
    title: "Advance through levels",
    description:
      "Complete five rounds to advance. Levels 1–5 use two colors and ask for one to five matches. Later levels add colors and have two to five matches. Earn points equal to your level for each correct match.",
    accent: "text-amber-300",
  },
  {
    number: "05",
    title: "Reach the final level",
    description:
      "The final level uses all six colors, hides how many matches there are, and awards 100 points per correct match. Keep playing new boards until all five hearts are gone.",
    accent: "text-violet-300",
  },
];

export default function NewGameRulesPage() {
  return (
    <main className="relative flex h-full min-h-0 flex-col overflow-y-auto bg-[#090A0F] px-4 py-8 text-white sm:px-8 sm:py-12">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            className="text-sm font-semibold text-slate-400 transition-colors hover:text-cyan-300"
            href="/new-game"
          >
            ← Back
          </Link>
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            The Hexagon
          </span>
        </header>

        <section className="flex flex-1 flex-col justify-center py-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">
              Before you play
            </p>
            <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
              Know the rules
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Memorize the colors, spot the matches, and see how far you can
              progress before your hearts run out.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {RULES.map((rule) => (
              <article
                className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl last:sm:col-span-2"
                key={rule.number}
              >
                <p className={`text-xs font-black tracking-[0.2em] ${rule.accent}`}>
                  {rule.number}
                </p>
                <h2 className="mt-2 text-lg font-black text-white">
                  {rule.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {rule.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              className="arcade-launch-button rounded-xl px-8 py-4 text-sm font-black"
              href="/new-game/play"
            >
              Start playing
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </section>

        <footer className="border-t border-white/10 pt-4 text-center text-xs text-slate-500">
          Standalone game · Not connected to the main game menu
        </footer>
      </div>
    </main>
  );
}
