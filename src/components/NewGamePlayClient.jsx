"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import NewGameBoard from "./NewGameBoard";

export default function NewGamePlayClient() {
  const [gameInstance, setGameInstance] = useState(0);

  function clearGame() {
    setGameInstance((current) => current + 1);
  }

  return (
    <main className="relative flex h-full min-h-0 flex-col overflow-hidden bg-[#090A0F] px-3 py-3 text-white sm:px-6 sm:py-4">
      <div aria-hidden="true" className="arcade-orb arcade-orb-cyan" />
      <div aria-hidden="true" className="arcade-orb arcade-orb-violet" />

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col">
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-2">
          <Link
            className="rounded-full border border-slate-700 bg-slate-900/90 px-4 py-2 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-400 hover:text-white"
            href="/new-game/rules"
            onClick={clearGame}
          >
            ← Back to rules
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/70 bg-cyan-400/10 px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]">
            <Image
              alt=""
              className="h-6 w-6 rounded-md"
              height={24}
              src="/images/five-hearts-games-icon.svg"
              width={24}
            />
            The Hexagon
          </span>
        </header>

        <section className="flex min-h-0 flex-1 items-center justify-center py-2">
          <div className="flex h-full min-h-0 w-full items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/50 px-2 py-2 sm:px-4">
            <NewGameBoard key={gameInstance} onLeaveGame={clearGame} />
          </div>
        </section>
      </div>
    </main>
  );
}
