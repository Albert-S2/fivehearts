import Link from "next/link";

export default function WordWireLayout({ children }) {
  return (
    <main className="wordwire-shell relative flex h-full min-h-0 flex-col overflow-y-auto bg-[#06152B] px-4 py-8 text-white sm:px-8 sm:py-12">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia" />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col">
        <header className="wordwire-header flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            className="wordwire-home-link text-sm font-semibold text-slate-400 transition-colors hover:text-cyan-300"
            href="/"
          >
            ← Main menu
          </Link>
          <span className="wordwire-brand rounded-full border border-fuchsia-400/20 bg-fuchsia-400/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-300">
            WordWire
          </span>
        </header>
        {children}
      </div>
    </main>
  );
}
