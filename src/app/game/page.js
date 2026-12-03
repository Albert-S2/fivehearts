import Link from "next/link";
import Image from "next/image";
import AdsterraBanner from "../../components/AdsterraBanner";
import AdsterraSocialBar from "../../components/AdsterraSocialBar";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  path: "/game",
  title: "Choose a Free Party Trivia Game Mode | Five Hearts Games",
  description:
    "Choose Solo, Duel, or Battle for a free multiplayer trivia game. Gather friends around one screen and compete to protect five hearts.",
});
// comment 1
const MODES = [
  {
    id: "solo",
    name: "Solo",
    description: "Play on your own and keep going until all five hearts are gone.",
    icon: "★",
    accent: "from-cyan-400/20",
  },
  {
    id: "duel",
    name: "Duel",
    description: "Face one opponent in a direct trivia fight.",
    icon: "⚔",
    accent: "from-amber-400/20",
  },
  {
    id: "battle",
    name: "Battle",
    description: "Bring teams together and compete for the top score.",
    icon: "✦",
    accent: "from-rose-400/20",
  },
];

export default function GamePage() {
  return (
    <main className="arcade-shell relative flex h-[100dvh] flex-col justify-between overflow-x-hidden overflow-y-auto bg-[#090A0F] px-4 pb-28 pt-4 text-white sm:px-8 sm:pb-24 sm:pt-6">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-violet" />
      <div className="relative z-10 mx-auto flex min-h-max w-full max-w-4xl flex-1 flex-col">
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-4">
          <Link className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs font-semibold text-slate-400 shadow-sm transition-all duration-200 hover:text-cyan-400" href="/">
            ← Back to game room
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
            <Image
              alt=""
              className="h-6 w-6 rounded-md"
              height={24}
              src="/images/five-hearts-games-icon.svg"
              width={24}
            />
            Five Hearts Quiz
          </span>
        </header>

        <section className="flex min-h-max flex-1 flex-col justify-center py-7 sm:py-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">Choose your mode</p>
            <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
              How will you play?
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Pick a way to play, gather everyone around, and start the next challenge.
            </p>
          </div>

          <div className="mt-5 grid min-h-max grid-cols-1 gap-2 sm:mt-8 sm:grid-cols-3 sm:gap-4">
            {MODES.map((mode) => (
              <a
                className="group flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/80 p-3 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-[1.01] hover:border-cyan-400/80 hover:shadow-cyan-950/40 active:scale-[0.99] sm:block sm:p-4 lg:p-6"
                href={`/game/${mode.id}`}
                key={mode.id}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 via-fuchsia-400 to-violet-500 text-xl font-black text-[#090A0F] shadow-lg shadow-fuchsia-500/20 sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl lg:h-14 lg:w-14 lg:text-3xl">
                  {mode.icon}
                </span>
                <h2 className="min-w-0 text-sm font-black text-white sm:mt-4 sm:text-xl lg:mt-5 lg:text-2xl">{mode.name}</h2>
                <p className="mt-2 hidden min-h-12 text-sm leading-6 text-slate-400 sm:block">{mode.description}</p>
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-[10px] font-black text-fuchsia-300 transition-transform duration-300 group-hover:translate-x-1 sm:ml-0 sm:mt-4 sm:gap-2 sm:text-xs lg:mt-5 lg:text-sm">
                  Choose {mode.name}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <div className="flex justify-center py-4 max-lg:fixed max-lg:bottom-0 max-lg:left-1/2 max-lg:z-50 max-lg:-translate-x-1/2 max-lg:bg-[#090A0F]/95 max-lg:pb-[env(safe-area-inset-bottom)] max-lg:pt-0">
          <AdsterraBanner
            breakpoint={1024}
            desktopUnit="728x90"
            mobileUnit="320x50"
          />
        </div>

        <footer className="shrink-0 border-t border-white/10 pt-4 text-center text-xs text-slate-500">
          Every mode uses the Five Hearts Quiz scoring and heart system.
        </footer>
      </div>
      <AdsterraSocialBar />
    </main>
  );
}
