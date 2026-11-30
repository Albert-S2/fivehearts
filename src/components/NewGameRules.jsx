"use client";

import Link from "next/link";
import { useState } from "react";

const RULES = [
  {
    icon: "✦",
    eyebrow: "Step 1",
    title: "Memorize the color wave",
    description:
      "Watch the center hexagon carefully as its colored triangles reveal one by one, then return to silver.",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    icon: "⬡",
    eyebrow: "Step 2",
    title: "Find the matching neighbors",
    description:
      "The six triangles touching the center reveal together. Click only the ones whose colors match their neighboring center triangles.",
    accent: "from-fuchsia-400 to-violet-500",
  },
  {
    icon: "♥",
    eyebrow: "Step 3",
    title: "Protect your hearts",
    description:
      "Each correct match earns points and turns its hexagon green. A wrong pick costs one heart, turns that hexagon red, and restarts the same round with a new pattern.",
    accent: "from-rose-500 to-fuchsia-500",
  },
  {
    icon: "★",
    eyebrow: "Step 4",
    title: "Advance through levels",
    description:
      "Complete five rounds to advance. Levels 1–5 use two colors and ask for one to five matches. Later levels add colors and have two to five matches. Earn points equal to your level for each correct match.",
    accent: "from-amber-400 to-orange-500",
  },
  {
    icon: "∞",
    eyebrow: "Final step",
    title: "Reach the final level",
    description:
      "The final level uses all six colors, hides how many matches there are, and awards 100 points per correct match. Keep playing new boards until all five hearts are gone.",
    accent: "from-violet-400 to-cyan-400",
  },
];

export default function NewGameRules() {
  const [ruleIndex, setRuleIndex] = useState(0);
  const isLastRule = ruleIndex === RULES.length - 1;
  const rule = RULES[ruleIndex];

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

        <section className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">
            Before you play
          </p>
          <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
            Know the play
          </h1>

          <article className="mt-7 w-full max-w-xl rounded-2xl border border-slate-700/60 bg-slate-900/80 p-7 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/80 sm:p-9">
            <div
              className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${rule.accent} text-3xl font-black text-white shadow-lg`}
            >
              {rule.icon}
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">
              {rule.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              {rule.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {rule.description}
            </p>
          </article>

          <div
            aria-label={`Rule ${ruleIndex + 1} of ${RULES.length}`}
            className="mt-6 flex items-center gap-2"
          >
            {RULES.map((rule, index) => (
              <button
                aria-label={`Go to ${rule.eyebrow.toLowerCase()}`}
                aria-current={index === ruleIndex ? "step" : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === ruleIndex ? "w-8 bg-cyan-400" : "w-2 bg-slate-700"
                }`}
                key={rule.title}
                onClick={() => setRuleIndex(index)}
                type="button"
              />
            ))}
          </div>

          <div className="mt-6 flex w-full max-w-xl items-center justify-between gap-4">
            <button
              className="text-sm font-bold text-slate-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              disabled={ruleIndex === 0}
              onClick={() => setRuleIndex((index) => index - 1)}
              type="button"
            >
              ← Previous rule
            </button>
            {isLastRule ? (
              <Link
                className="arcade-launch-button rounded-xl px-7 py-3 text-sm font-extrabold"
                href="/new-game/play"
              >
                Start playing →
              </Link>
            ) : (
              <button
                className="arcade-launch-button rounded-xl px-7 py-3 text-sm font-extrabold"
                onClick={() => setRuleIndex((index) => index + 1)}
                type="button"
              >
                Next rule →
              </button>
            )}
          </div>

          {!isLastRule && (
            <Link
              className="mt-5 text-sm font-bold text-slate-500 transition-colors hover:text-white"
              href="/new-game/play"
            >
              Skip rules
            </Link>
          )}
        </section>

        <footer className="border-t border-white/10 pt-4 text-center text-xs text-slate-500">
          Standalone game · Not connected to the main game menu
        </footer>
      </div>
    </main>
  );
}
