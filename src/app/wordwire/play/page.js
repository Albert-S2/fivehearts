import Link from "next/link";
import WordWireRing from "../../../components/WordWireRing";
import "../../../components/WordWireRing.css";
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
    <section className="wordwire-play-page flex flex-1 flex-col items-center justify-center py-8 text-center">
      <p className="wordwire-preview-label text-xs font-bold uppercase tracking-[0.35em] text-fuchsia-300">
        WordWire preview
      </p>
      <h1 className="wordwire-metal-text mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-5xl font-black tracking-tight text-transparent sm:text-7xl">
        WordWire
      </h1>
      <WordWireRing />
      <Link
        className="wordwire-back-link mt-6 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-400 hover:text-white"
        href="/wordwire/rules"
      >
        Back to rules
      </Link>
    </section>
  );
}
