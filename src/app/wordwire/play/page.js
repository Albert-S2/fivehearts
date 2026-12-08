import Link from "next/link";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/wordwire/play",
    title: "Play WordWire | Five Hearts Games",
    description: "The WordWire game is currently in development.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function WordWirePlayPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-8 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-fuchsia-300">
        Game page
      </p>
      <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl">
        WordWire
      </h1>
      <article className="mt-8 w-full max-w-xl rounded-3xl border border-slate-700/60 bg-slate-900/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
        <h2 className="text-xl font-black text-white sm:text-2xl">
          Gameplay is under construction
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
          This is the game route. The playable WordWire experience will be built
          here.
        </p>
      </article>
      <Link
        className="mt-6 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-400 hover:text-white"
        href="/wordwire/rules"
      >
        Back to rules
      </Link>
    </section>
  );
}
