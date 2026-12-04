import Link from "next/link";
import Image from "next/image";
import AdsterraBanner from "../components/AdsterraBanner";
import AdsterraNativeBanner from "../components/AdsterraNativeBanner";

export default function Home() {
  return (
    <main className="relative h-full min-h-0 overflow-x-hidden overflow-y-auto bg-[#090A0F] text-white">
      <section
        aria-label="Five Hearts game launcher"
        className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden px-4 pt-4 sm:px-8 sm:pt-6"
      >
        <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
        <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia" />
        <div aria-hidden="true" className="arcade-orb arcade-orb-violet" />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col pb-28 sm:pb-24">
          <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <Image
                alt="Five Hearts Games"
                className="h-10 w-10 rounded-xl"
                height={40}
                priority
                src="/images/five-hearts-games-icon.svg"
                width={40}
              />
              <span className="block text-lg font-black tracking-tight">Five Hearts Games</span>
            </div>
          </header>

          <div className="flex flex-1 flex-col items-center justify-center py-7 text-center sm:py-8">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">Choose your next game</p>
            <h1 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
              What are we playing?
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Gather around, pick a challenge, and let the room decide who takes the crown.
            </p>

            <div className="mt-7 grid w-full max-w-4xl gap-4 sm:grid-cols-2">
              <Link
                className="group w-full overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/80 p-4 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/80 hover:shadow-cyan-950/40 sm:p-6"
                href="/new-game/rules"
              >
                <div className="relative -mx-4 -mt-4 aspect-[826/768] overflow-hidden sm:-mx-6 sm:-mt-6">
                  <Image
                    alt="The Hexagon board with colorful matching triangles"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 45vw, 400px"
                    src="/images/hexagon-card-art.jpeg"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/10"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-cyan-200/30 bg-slate-950/75 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
                    Color &amp; memory
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-black text-white sm:mt-6 sm:text-3xl">The Hexagon</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Memorize the colors, find matching neighbors, and build your score through changing levels.
                </p>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex gap-2">
                    {["bg-yellow-300", "bg-red-400", "bg-emerald-400", "bg-sky-300", "bg-orange-400", "bg-purple-400"].map((color) => (
                      <span className={`h-3 w-3 rounded-full ${color}`} key={color} />
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-sm font-black text-cyan-300">
                    Play game
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>

              <Link
                className="group w-full overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/80 p-4 text-left shadow-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/80 hover:shadow-cyan-950/40 sm:p-6"
                href="/game"
              >
                <div className="relative -mx-4 -mt-4 aspect-[826/768] overflow-hidden sm:-mx-6 sm:-mt-6">
                  <Image
                    alt="Five Hearts Quiz artwork with an open book and question mark"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                    sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 45vw, 400px"
                    src="/images/five-hearts-quiz-card-art.jpeg"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/10"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-fuchsia-200/30 bg-slate-950/75 px-3 py-1 text-xs font-bold uppercase tracking-wider text-fuchsia-200">
                    Trivia &amp; competition
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-black text-white sm:mt-6 sm:text-3xl">Five Hearts Quiz</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  A fast trivia battle where every team protects five hearts while collecting points.
                </p>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex gap-2">
                    {["bg-rose-400", "bg-cyan-400", "bg-emerald-400", "bg-amber-300", "bg-fuchsia-400"].map((color) => (
                      <span className={`h-3 w-3 rounded-full ${color}`} key={color} />
                    ))}
                  </div>
                  <span className="flex items-center gap-2 text-sm font-black text-fuchsia-300">
                    Open game
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden border-t border-cyan-400/20 bg-slate-950/95 px-4 py-12 sm:px-8 sm:py-20">
        <div aria-hidden="true" className="arcade-orb arcade-orb-cyan opacity-30" />
        <div aria-hidden="true" className="arcade-orb arcade-orb-fuchsia opacity-25" />
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="-mx-4 mb-8 flex justify-center sm:mx-0">
            <AdsterraBanner
              breakpoint={1024}
              desktopUnit="728x90"
              mobileUnit="320x50"
            />
          </div>
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">Welcome to Five Hearts Games</p>
            <h2 className="mt-3 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-5xl">
              Every game starts with five hearts
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Five Hearts Games brings together quick, easy-to-start browser games around one shared idea: protect your five hearts. Each game offers a different challenge, but your hearts are always on the line.
            </p>
          </header>

          <section aria-label="What Five Hearts Games is about" className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2">
            <article className="rounded-2xl border border-cyan-400/25 bg-slate-900/80 p-5 shadow-xl shadow-cyan-950/20 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">The shared idea</p>
              <h3 className="mt-2 text-xl font-black text-white">Five hearts to protect</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Every game begins with five hearts. Mistakes can cost a heart, so each move matters: keep your hearts and stay in the game.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-300">Different challenges</p>
              <h3 className="mt-2 text-xl font-black text-white">Use different skills</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Test your knowledge in Five Hearts Quiz or your color memory in The Hexagon. More kinds of games are on the way.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">Play your way</p>
              <h3 className="mt-2 text-xl font-black text-white">Go solo or bring friends</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Choose a solo challenge or gather people around one screen. Each game has its own way to play, with five hearts connecting them all.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-300">A growing collection</p>
              <h3 className="mt-2 text-xl font-black text-white">More games are coming</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Five Hearts Games will keep adding new ways to play. Whatever the challenge, the shared five-heart idea is at the center.
              </p>
            </article>
          </section>

          <div className="my-10 flex justify-center">
            <AdsterraNativeBanner />
          </div>

          <section aria-labelledby="featured-games-title" className="mt-14 sm:mt-20">
            <header className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-fuchsia-300">Explore the game collection</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl" id="featured-games-title">
                Different challenges, shared five-heart stakes
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                Choose the kind of challenge you enjoy. Every game has its own style, and all of them share five hearts to protect.
              </p>
            </header>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Color &amp; memory</p>
                <h3 className="mt-3 text-xl font-black text-white">The Hexagon</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Memorize the colors, choose matching neighbors, and advance through levels as the challenge changes.
                </p>
                <Link className="mt-4 inline-flex text-sm font-black text-cyan-300 hover:text-cyan-200" href="/new-game/rules">
                  Explore The Hexagon <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </article>
              <article className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-5 shadow-xl sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-300">Knowledge &amp; teamwork</p>
                <h3 className="mt-3 text-xl font-black text-white">Five Hearts Quiz</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Answer trivia on your own or compete with friends in a duel or team battle. Wrong answers put your hearts at risk.
                </p>
                <Link className="mt-4 inline-flex text-sm font-black text-fuchsia-300 hover:text-fuchsia-200" href="/game">
                  Explore the quiz <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </article>
            </div>
            <p className="mt-6 text-center text-sm font-semibold text-slate-400">
              More games are coming, all connected by the five-heart idea.
            </p>
          </section>

          <section className="mt-12 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6 text-center sm:mt-16 sm:p-8">
            <h2 className="text-2xl font-black text-white">Ready for your next challenge?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Pick a game, protect your hearts, and see how far you get.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link className="arcade-launch-button min-w-[14rem] rounded-xl px-6 py-3 text-sm font-black" href="/new-game/rules">
                Play The Hexagon
              </Link>
              <Link className="arcade-launch-button min-w-[14rem] rounded-xl px-6 py-3 text-sm font-black" href="/game">
                Play Five Hearts Quiz
              </Link>
            </div>
          </section>

          <footer className="mt-12 border-t border-white/10 pt-6 text-center">
            <nav aria-label="Site information" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <Link className="transition-colors hover:text-cyan-200 focus-visible:text-cyan-200" href="/privacy-policy">Privacy Policy</Link>
              <Link className="transition-colors hover:text-cyan-200 focus-visible:text-cyan-200" href="/about">About</Link>
              <Link className="transition-colors hover:text-cyan-200 focus-visible:text-cyan-200" href="/contact">Contact</Link>
            </nav>
            <p className="mt-4 text-xs text-slate-500">Five Hearts Games · Free browser games</p>
          </footer>
        </div>
      </section>
      <div
        aria-hidden="true"
        className="shrink-0"
        style={{
          height: "calc(var(--anchor-ad-height) + var(--anchor-ad-gap) + env(safe-area-inset-bottom, 0px))",
        }}
      />
    </main>
  );
}
