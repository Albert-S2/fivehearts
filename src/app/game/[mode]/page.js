import Link from "next/link";
import BattleSetup from "../../../components/BattleSetup";
import { createPageMetadata } from "../../../lib/seo";

const MODE_DETAILS = {
  solo: {
    name: "Solo",
    description: "A personal trivia challenge with a score to beat.",
  },
  duel: {
    name: "Duel",
    description: "A head-to-head Five Hearts Quiz match for two players.",
  },
  battle: {
    name: "Battle",
    description: "A team trivia arena for a larger group.",
  },
};
// new text
export function generateStaticParams() {
  return Object.keys(MODE_DETAILS).map((mode) => ({ mode }));
}

export async function generateMetadata({ params }) {
  const { mode } = await params;
  const details = MODE_DETAILS[mode];

  if (!details) {
    return {
      title: "Game mode unavailable | Five Hearts Games",
      robots: { index: false, follow: false },
    };
  }

  const descriptions = {
    solo: "Play a free solo browser trivia challenge. Answer questions, protect five hearts, and keep your score climbing.",
    duel: "Challenge a friend to free multiplayer trivia on one shared screen. Take turns answering and protect your five hearts.",
    battle:
      "Bring your group together for a free shared-screen party trivia battle. Compete for points while protecting five hearts.",
  };
  const titles = {
    solo: "Free Solo Trivia Challenge | Five Hearts Games",
    duel: "Free Multiplayer Trivia Duel | Five Hearts Games",
    battle: "Free Party Trivia Battle for Groups | Five Hearts Games",
  };

  return createPageMetadata({
    path: `/game/${mode}`,
    title: titles[mode],
    description: descriptions[mode],
  });
}
// The ModePage component is an asynchronous function that takes in a params object, which contains the mode parameter. It retrieves the mode from the params and looks up the corresponding details in the MODE_DETAILS object. If the mode is "battle", it renders the BattleSetup component. Otherwise, it renders a main section with information about the selected game mode, including its name and description. If the mode is not found in MODE_DETAILS, it defaults to a generic message indicating that the game mode is not available yet.
export default async function ModePage({ params = {} }) {
  const resolvedParams = await params;
  const mode = resolvedParams?.mode;
  const details = MODE_DETAILS[mode] || {
    name: "Five Hearts Quiz",
    description: "This game mode is not available yet.",
  };

  if (mode === "battle" || mode === "duel" || mode === "solo") return <BattleSetup mode={mode} />;
// If the mode is not one of the predefined modes, it renders a fallback UI indicating that the game mode is not available yet. This ensures that users are informed about the availability of different game modes and provides a consistent user experience across the application.
  return (
    <main className="manga-shell flex h-[100dvh] items-center justify-center overflow-y-auto bg-slate-950 px-4 py-8 pb-28 text-white sm:px-6 sm:py-12 sm:pb-24">
      <section className="w-full max-w-xl text-center">
        <Link className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs font-semibold text-slate-400 shadow-sm transition-all duration-200 hover:text-cyan-400" href="/game">
          ← Back to modes
        </Link>
        <div className="mt-12 rounded-3xl border border-amber-400/30 bg-slate-900 p-8 shadow-2xl shadow-amber-950/20">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amber-400 text-3xl font-black text-slate-950">
            5
          </span>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.35em] text-amber-400">Five Hearts Quiz · {details.name}</p>
          <h1 className="mt-4 text-4xl font-black">{details.name} setup</h1>
          <p className="mt-4 leading-7 text-slate-400">{details.description}</p>
          <div className="mt-8 rounded-2xl border border-dashed border-slate-700 px-5 py-6 text-sm text-slate-500">
            This mode is ready for its game setup and rules.
          </div>
        </div>
      </section>
    </main>
  );
}
