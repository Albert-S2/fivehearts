import Link from "next/link";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/wordwire/rules",
    title: "How to Play WordWire | Five Hearts Games",
    description:
      "Learn how to solve WordWire clues by tracing answers through neighboring letters on the ring.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function WordWireRulesPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-8 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">
        The rules
      </p>
      <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
        How to play WordWire
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
        Read the clue, then connect neighboring letters on the ring to spell its
        answer.
      </p>

      <ol className="mt-8 grid w-full max-w-3xl gap-4 text-left sm:grid-cols-3">
        <li className="rounded-2xl border border-slate-700/60 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            Step 1
          </span>
          <h2 className="mt-3 text-xl font-black text-white">Read the clue</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            The clue in the center tells you which word to find.
          </p>
        </li>
        <li className="rounded-2xl border border-slate-700/60 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-300">
            Step 2
          </span>
          <h2 className="mt-3 text-xl font-black text-white">Scan the ring</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Press Start to reveal the letters clockwise. Stop pauses the reveal,
            and Resume continues it.
          </p>
        </li>
        <li className="rounded-2xl border border-slate-700/60 bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Step 3
          </span>
          <h2 className="mt-3 text-xl font-black text-white">Wire the word</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Select letters in order. Each new letter must be in a circle next to
            the one before it—no skipping around the ring.
          </p>
        </li>
      </ol>

      <p className="mt-6 max-w-2xl rounded-xl border border-amber-300/20 bg-amber-300/5 px-5 py-4 text-sm leading-6 text-amber-100/80">
        The game is still being built. The preview currently shows the letter
        reveal; selecting and submitting an answer is not available yet.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          className="arcade-launch-button min-w-[14rem] rounded-xl px-6 py-3 text-sm font-black"
          href="/wordwire/play"
        >
          See the preview
        </Link>
        <Link
          className="rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-400 hover:text-white"
          href="/wordwire"
        >
          Back to WordWire
        </Link>
      </div>
    </section>
  );
}
