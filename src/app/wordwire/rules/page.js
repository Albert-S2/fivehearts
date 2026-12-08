import Link from "next/link";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/wordwire/rules",
    title: "How to Play WordWire | Five Hearts Games",
    description: "The WordWire game rules are currently in development.",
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
        Before you play
      </p>
      <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
        How to play WordWire
      </h1>
      <article className="mt-8 w-full max-w-xl rounded-3xl border border-slate-700/60 bg-slate-900/80 p-7 text-left shadow-2xl backdrop-blur-xl sm:p-10">
        <span className="inline-flex rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-300">
          Rules in development
        </span>
        <h2 className="mt-5 text-xl font-black text-white sm:text-2xl">
          The instructions will appear here
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
          WordWire’s rules are still being designed. This page is ready for the
          instructions before the game is released.
        </p>
      </article>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          className="arcade-launch-button min-w-[14rem] rounded-xl px-6 py-3 text-sm font-black"
          href="/wordwire/play"
        >
          Open game page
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
