import Link from "next/link";
import { createPageMetadata } from "../../lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/wordwire",
    title: "WordWire | Five Hearts Games",
    description: "WordWire is a new Five Hearts game currently in development.",
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function WordWirePage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-8 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">
        A new game is in the works
      </p>
      <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl">
        WordWire
      </h1>
      <article className="mt-8 w-full max-w-xl rounded-3xl border border-slate-700/60 bg-slate-900/80 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-fuchsia-300/30 bg-gradient-to-br from-cyan-300/20 via-fuchsia-400/20 to-violet-500/20 text-3xl font-black text-fuchsia-200">
          W
        </div>
        <h2 className="mt-5 text-xl font-black text-white sm:text-2xl">
          Coming soon
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
          WordWire is not playable yet. This page is where the game will take shape.
        </p>
        <Link
          className="arcade-launch-button mt-6 inline-flex min-w-[14rem] justify-center rounded-xl px-6 py-3 text-sm font-black"
          href="/wordwire/rules"
        >
          View the rules
        </Link>
      </article>
    </section>
  );
}
