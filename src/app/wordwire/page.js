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
    <main className="relative flex h-full min-h-0 flex-col overflow-y-auto bg-[#090A0F] px-4 py-8 text-white sm:px-8 sm:py-12">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            className="text-sm font-semibold text-slate-400 transition-colors hover:text-cyan-300"
            href="/"
          >
            ← Main menu
          </Link>
          <span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-300">
            In development
          </span>
        </header>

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
          </article>
        </section>
      </div>
    </main>
  );
}
