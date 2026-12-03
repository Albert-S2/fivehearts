"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import SoloGameOverModal from "./SoloGameOverModal";
import AdsterraBanner from "./AdsterraBanner";

const HEX_RADIUS = 64;
const HEX_CENTERS = [
  { x: 220, y: 190 },
  { x: 331, y: 190 },
  { x: 275.5, y: 94 },
  { x: 164.5, y: 94 },
  { x: 109, y: 190 },
  { x: 164.5, y: 286 },
  { x: 275.5, y: 286 },
];
const TRIANGLE_COUNT = 6;
const TURN_HALF_DURATION = 300;
const FEEDBACK_DELAY = 1000;
const INITIAL_LEVELS = 5;
const LEVELS_PER_COLOR_SET = TRIANGLE_COUNT - 2;
const LAST_COLOR_COUNT = 6;
const CENTER_METALS = [
  "yellow",
  "dark-red",
  "green",
  "light-blue",
  "orange",
  "purple",
];
const FINAL_LEVEL =
  INITIAL_LEVELS + (LAST_COLOR_COUNT - 2) * LEVELS_PER_COLOR_SET + 1;
const METAL_NAMES = {
  yellow: "yellow",
  "dark-red": "dark red",
  green: "green",
  "light-blue": "light blue",
  orange: "orange",
  purple: "purple",
};
const OUTER_MATCH_TRIANGLES = [3, 2, 1, 0, 5, 4];

function getHexVertices(x, y) {
  return Array.from({ length: TRIANGLE_COUNT }, (_, index) => {
    const angle = ((-30 + index * 60) * Math.PI) / 180;
    return {
      x: x + HEX_RADIUS * Math.cos(angle),
      y: y + HEX_RADIUS * Math.sin(angle),
    };
  });
}

function toPoints(points) {
  return points.map(({ x, y }) => `${x},${y}`).join(" ");
}

function shuffle(items) {
  const shuffledItems = [...items];

  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[swapIndex]] = [
      shuffledItems[swapIndex],
      shuffledItems[index],
    ];
  }

  return shuffledItems;
}

function getLevelRules(level) {
  if (level <= INITIAL_LEVELS) {
    return { colorCount: 2, isFinal: false, matchCount: level };
  }

  if (level >= FINAL_LEVEL) {
    return {
      colorCount: LAST_COLOR_COUNT,
      isFinal: true,
      matchCount: null,
    };
  }

  const levelOffset = level - INITIAL_LEVELS - 1;

  return {
    colorCount: 3 + Math.floor(levelOffset / LEVELS_PER_COLOR_SET),
    isFinal: false,
    matchCount: 2 + (levelOffset % LEVELS_PER_COLOR_SET),
  };
}

function createRound(level) {
  const rules = getLevelRules(level);
  const availableColors = shuffle(CENTER_METALS).slice(0, rules.colorCount);
  const centerColors = shuffle(
    Array.from(
      { length: TRIANGLE_COUNT },
      (_, index) => availableColors[index % availableColors.length],
    ),
  );
  const matchCount = rules.isFinal
    ? Math.floor(Math.random() * (TRIANGLE_COUNT - 1)) + 1
    : rules.matchCount;
  const matchingCenterTriangles = new Set(
    shuffle(Array.from({ length: TRIANGLE_COUNT }, (_, index) => index)).slice(
      0,
      matchCount,
    ),
  );
  const neighbors = OUTER_MATCH_TRIANGLES.map((outerTriangleIndex) => {
    const centerTriangleIndex = (outerTriangleIndex + 3) % TRIANGLE_COUNT;
    const targetColor = centerColors[centerTriangleIndex];
    const isMatch = matchingCenterTriangles.has(centerTriangleIndex);
    const otherColors = availableColors.filter((color) => color !== targetColor);

    return {
      color: isMatch
        ? targetColor
        : otherColors[Math.floor(Math.random() * otherColors.length)],
      isMatch,
      selected: false,
    };
  });

  return { centerColors, matchCount, neighbors };
}

function emptyRound() {
  return {
    centerColors: CENTER_METALS,
    matchCount: 0,
    neighbors: Array(TRIANGLE_COUNT).fill(null),
  };
}

function facetId(hexIndex, triangleIndex) {
  return `${hexIndex}:${triangleIndex}`;
}

function wait(duration) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}

export default function NewGameBoard({ onLeaveGame }) {
  const [roundData, setRoundData] = useState(emptyRound);
  const [coloredCenter, setColoredCenter] = useState(
    () => Array(TRIANGLE_COUNT).fill(false),
  );
  const [neighborsRevealed, setNeighborsRevealed] = useState(false);
  const [activeFacets, setActiveFacets] = useState([]);
  const [phase, setPhase] = useState("ready");
  const [hearts, setHearts] = useState(5);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(1);
  const [mistakeMessage, setMistakeMessage] = useState("");
  const isPlaying = useRef(false);

  useEffect(() => {
    let nextPhase;

    if (phase === "completionFeedback") {
      const levelRules = getLevelRules(level);
      nextPhase = !levelRules.isFinal && round === 5 ? "levelComplete" : "roundComplete";
    } else if (phase === "mistakeFeedback") {
      nextPhase = "mistake";
    } else if (phase === "gameOverFeedback") {
      nextPhase = "gameOver";
    } else {
      return undefined;
    }

    const timeoutId = setTimeout(() => setPhase(nextPhase), FEEDBACK_DELAY);

    return () => clearTimeout(timeoutId);
  }, [level, phase, round]);

  async function runRound(nextRoundData) {
    if (isPlaying.current) return;
    isPlaying.current = true;
    setMistakeMessage("");
    setRoundData(nextRoundData);
    setColoredCenter(Array(TRIANGLE_COUNT).fill(false));
    setNeighborsRevealed(false);
    setPhase("revealing");

    for (let triangleIndex = 0; triangleIndex < TRIANGLE_COUNT; triangleIndex += 1) {
      const previousTriangle = triangleIndex - 1;
      setActiveFacets(
        previousTriangle >= 0
          ? [
              facetId(0, previousTriangle),
              facetId(0, triangleIndex),
            ]
          : [facetId(0, triangleIndex)],
      );
      await wait(TURN_HALF_DURATION);
      setColoredCenter((current) =>
        current.map((isColored, index) => {
          if (index === triangleIndex) return true;
          if (index === previousTriangle) return false;
          return isColored;
        }),
      );
      await wait(TURN_HALF_DURATION);
    }

    setPhase("returning");
    setActiveFacets([facetId(0, TRIANGLE_COUNT - 1)]);
    await wait(TURN_HALF_DURATION);
    setColoredCenter((current) =>
      current.map((isColored, index) =>
        index === TRIANGLE_COUNT - 1 ? false : isColored,
      ),
    );
    await wait(TURN_HALF_DURATION);

    setPhase("revealingNeighbors");
    setActiveFacets(
      OUTER_MATCH_TRIANGLES.map((triangleIndex, index) =>
        facetId(index + 1, triangleIndex),
      ),
    );
    await wait(TURN_HALF_DURATION);
    setNeighborsRevealed(true);
    await wait(TURN_HALF_DURATION);

    setActiveFacets([]);
    setPhase("matching");
    isPlaying.current = false;
  }

  function startRound() {
    if (phase !== "ready") return;
    void runRound(createRound(level));
  }

  function retryRound() {
    if (phase !== "mistake") return;
    void runRound(createRound(level));
  }

  function chooseNeighbor(neighborIndex) {
    if (phase !== "matching") return;

    const chosenNeighbor = roundData.neighbors[neighborIndex];
    if (!chosenNeighbor || chosenNeighbor.selected) return;

    const nextNeighbors = roundData.neighbors.map((neighbor, index) =>
      index === neighborIndex ? { ...neighbor, selected: true } : neighbor,
    );
    setRoundData((current) => ({ ...current, neighbors: nextNeighbors }));

    if (chosenNeighbor.isMatch) {
      const levelRules = getLevelRules(level);
      setScore((current) => current + (levelRules.isFinal ? 100 : level));
      const matchesFound = nextNeighbors.filter(
        (neighbor) => neighbor.isMatch && neighbor.selected,
      ).length;

      if (matchesFound === roundData.matchCount) {
        setPhase("completionFeedback");
      }
      return;
    }

    const remainingHearts = hearts - 1;
    setHearts(remainingHearts);

    if (remainingHearts === 0) {
      setMistakeMessage("Incorrect match. You lost your last heart. Game over.");
      setPhase("gameOverFeedback");
      return;
    }

    setMistakeMessage("Incorrect match. You lost one heart.");
    setPhase("mistakeFeedback");
  }

  function handleNeighborKeyDown(event, neighborIndex) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseNeighbor(neighborIndex);
    }
  }

  function resetBoard() {
    setRoundData(emptyRound());
    setColoredCenter(Array(TRIANGLE_COUNT).fill(false));
    setNeighborsRevealed(false);
    setActiveFacets([]);
  }

  function startNextRound() {
    if (phase !== "roundComplete") return;

    resetBoard();
    let nextLevel = level;
    let nextRound = round + 1;

    if (!levelRules.isFinal && round === 5) {
      nextLevel += 1;
      nextRound = 1;
    }
    setLevel(nextLevel);
    setRound(nextRound);
    void runRound(createRound(nextLevel));
  }

  function startNextLevel() {
    if (phase !== "levelComplete") return;

    resetBoard();
    setLevel((current) => current + 1);
    setRound(1);
    void runRound(createRound(level + 1));
  }

  function restartGame() {
    resetBoard();
    setLevel(1);
    setRound(1);
    setScore(0);
    setHearts(5);
    setMistakeMessage("");
    void runRound(createRound(1));
  }

  const levelRules = getLevelRules(level);
  const scorePerCorrect = levelRules.isFinal ? 100 : level;
  const phaseLabel = {
    ready: levelRules.isFinal
      ? "Final level: match colors to earn 100 points each."
      : `Level ${level}: find ${levelRules.matchCount} ${levelRules.matchCount === 1 ? "match" : "matches"} for ${scorePerCorrect} point${scorePerCorrect === 1 ? "" : "s"} each.`,
    revealing: "Watch the center triangles in order.",
    returning: "The center is resetting.",
    revealingNeighbors: "The neighboring triangles are revealing together.",
    matching: "Select only the neighbors that match.",
    completionFeedback: "All matches found!",
    mistakeFeedback: mistakeMessage,
    mistake: mistakeMessage,
    roundComplete: `Level ${level}, round ${round} complete!`,
    levelComplete: `Level ${level} complete!`,
    gameOverFeedback: "No hearts remaining. Game over.",
  }[phase];
  const nextLevel = level + 1;
  const nextLevelRules = getLevelRules(nextLevel);
  const nextLevelObjective = nextLevelRules.isFinal
    ? `Final level: memorize all six center colors, then find every matching neighbor. The number of matches changes each board. Earn 100 points per match; a wrong pick costs one heart.`
    : `Level ${nextLevel}: memorize ${nextLevelRules.colorCount} center colors, then find all ${nextLevelRules.matchCount} matching neighbors. Earn ${nextLevel} point${nextLevel === 1 ? "" : "s"} per match; a wrong pick costs one heart.`;

  if (phase === "gameOver") {
    return (
      <SoloGameOverModal
        gameMode="Hexagon"
        gameTitle="The Hexagon"
        isOverlay
        leaderboardTable="hexagon_leaderboard"
        mainMenuHref="/"
        onMainMenu={onLeaveGame}
        modeLabel="Solo game"
        onPlayAgain={restartGame}
        playerName=""
        resultDescription="Your game is over. Your final score is below."
        resultEyebrow="The Hexagon run complete"
        score={score}
        sharePath="/new-game/rules"
      />
    );
  }

  return (
    <div className="grid h-full min-h-0 w-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-stretch gap-2 md:grid-cols-[11rem_minmax(0,1fr)_11rem] md:grid-rows-1 md:gap-5 lg:grid-cols-[14rem_minmax(0,1fr)_14rem]">
      <div
        aria-label="Game status"
        className="grid w-full grid-cols-3 gap-2 md:flex md:flex-col md:gap-3"
      >
        <div className="flex items-center justify-between gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-2 sm:px-4 sm:py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            Level
          </p>
          <p className="text-lg font-black text-white sm:text-xl">
            {levelRules.isFinal ? `Final ${FINAL_LEVEL}` : level}
          </p>
        </div>
        <div className="flex items-center justify-between gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-2 sm:px-4 sm:py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            {levelRules.isFinal ? "Board" : "Round"}
          </p>
          <p className="text-lg font-black text-white sm:text-xl">
            {levelRules.isFinal ? round : `${round}/5`}
          </p>
        </div>
        <div className="flex items-center justify-between gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-2 sm:px-4 sm:py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            Matches
          </p>
          <p className="text-lg font-black text-white sm:text-xl">
            {levelRules.isFinal ? "?" : levelRules.matchCount}
          </p>
        </div>
        <div className="flex items-center justify-between gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-2 sm:px-4 sm:py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            Score
          </p>
          <p className="text-lg font-black text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.55)] sm:text-xl">
            {score}
          </p>
        </div>
        <div
          aria-label={`${hearts} of 5 hearts remaining`}
          className="flex items-center justify-between gap-1 rounded-xl border border-slate-800 bg-slate-900/80 px-2 py-2 sm:px-4 sm:py-3"
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 sm:text-xs">
            Hearts
          </p>
          <p aria-hidden="true" className="flex items-center text-base font-black leading-none sm:text-lg">
            {Array.from({ length: 5 }, (_, index) => (
              <span
                className={
                  index < hearts
                    ? "text-rose-400 drop-shadow-[0_0_6px_rgba(251,113,133,0.65)]"
                    : "text-slate-700"
                }
                key={index}
              >
                ♥
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="hex-board-spotlight flex min-h-0 w-full items-center justify-center">
        <svg
          aria-labelledby="hex-board-title hex-board-description"
          className="hex-board h-auto max-h-[42vh] w-full max-w-[28rem] md:max-h-[min(76vh,44rem)] md:max-w-[34rem] lg:max-w-[44rem]"
          focusable="false"
          onMouseDown={(event) => event.preventDefault()}
          role="group"
          viewBox="0 0 440 380"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title id="hex-board-title">The Hexagon color matching game</title>
          <desc id="hex-board-description">
            Memorize the six center colors as they move in a wave. Then select
            matching colors from the six surrounding triangles that touch the
            center. Correct matches earn points based on the level, and incorrect
            picks lose a heart.
          </desc>
          <defs>
          <linearGradient id="silver-metal" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd2da" />
            <stop offset="18%" stopColor="#afb8c2" />
            <stop offset="34%" stopColor="#d7dce2" />
            <stop offset="56%" stopColor="#aeb7c2" />
            <stop offset="76%" stopColor="#cbd1d9" />
            <stop offset="100%" stopColor="#9da7b2" />
          </linearGradient>
          <linearGradient id="metal-yellow" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#854d0e" />
            <stop offset="24%" stopColor="#facc15" />
            <stop offset="42%" stopColor="#fef9c3" />
            <stop offset="62%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#713f12" />
          </linearGradient>
          <linearGradient id="metal-dark-red" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#450a0a" />
            <stop offset="24%" stopColor="#b91c1c" />
            <stop offset="42%" stopColor="#fecaca" />
            <stop offset="62%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
          <linearGradient id="metal-green" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="24%" stopColor="#6ee7b7" />
            <stop offset="42%" stopColor="#ecfdf5" />
            <stop offset="62%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
          <linearGradient id="metal-light-blue" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#075985" />
            <stop offset="24%" stopColor="#7dd3fc" />
            <stop offset="42%" stopColor="#e0f2fe" />
            <stop offset="62%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
          <linearGradient id="metal-orange" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#7c2d12" />
            <stop offset="24%" stopColor="#fb923c" />
            <stop offset="42%" stopColor="#ffedd5" />
            <stop offset="62%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
          <linearGradient id="metal-purple" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#3b0764" />
            <stop offset="24%" stopColor="#c084fc" />
            <stop offset="42%" stopColor="#f3e8ff" />
            <stop offset="62%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#581c87" />
          </linearGradient>
          </defs>
        {HEX_CENTERS.map(({ x, y }, hexIndex) => {
          const vertices = getHexVertices(x, y);
          const outerNeighbor =
            hexIndex > 0 ? roundData.neighbors[hexIndex - 1] : null;
          const isCorrectHex =
            Boolean(outerNeighbor?.selected) && Boolean(outerNeighbor?.isMatch);
          const isWrongHex =
            Boolean(outerNeighbor?.selected) && !outerNeighbor?.isMatch;

          return (
            <g key={`${x}-${y}`}>
              {vertices.map((vertex, triangleIndex) => {
                const nextVertex = vertices[(triangleIndex + 1) % vertices.length];
                const points = toPoints([{ x, y }, vertex, nextVertex]);
                const isCenterHex = hexIndex === 0;
                const neighborIndex = hexIndex - 1;
                const neighbor = isCenterHex
                  ? null
                  : roundData.neighbors[neighborIndex];
                const isNeighborTarget =
                  !isCenterHex &&
                  triangleIndex === OUTER_MATCH_TRIANGLES[neighborIndex];
                const isColoredCenter =
                  isCenterHex && coloredCenter[triangleIndex];
                const isColoredNeighbor =
                  isNeighborTarget && neighborsRevealed;
                const isColored =
                  isColoredCenter ||
                  isColoredNeighbor ||
                  isCorrectHex ||
                  isWrongHex;
                const isActive = activeFacets.includes(
                  facetId(hexIndex, triangleIndex),
                );
                const color = isCenterHex
                  ? roundData.centerColors[triangleIndex]
                  : neighbor?.color ?? "yellow";
                const facetColor = isCorrectHex
                  ? "#34d399"
                  : isWrongHex
                    ? "#fb7185"
                    : `url(#metal-${color})`;
                const isSelectedNeighbor =
                  isNeighborTarget && neighbor?.selected;
                const selectedStroke = isSelectedNeighbor
                  ? neighbor.isMatch
                    ? "#34d399"
                    : "#fb7185"
                  : "#0f172a";
                const canSelect =
                  isNeighborTarget &&
                  phase === "matching" &&
                  !neighbor?.selected;
                const neighborLabel = isNeighborTarget
                  ? `Neighbor ${neighborIndex + 1}, ${
                      neighborsRevealed
                        ? `${METAL_NAMES[neighbor?.color ?? "yellow"]} metallic`
                        : "color hidden"
                    }${
                      neighbor?.selected
                        ? neighbor.isMatch
                          ? ", correct match"
                          : ", incorrect pick"
                        : ""
                    }`
                  : undefined;

                return (
                  <g
                    aria-disabled={
                      isNeighborTarget && !canSelect ? true : undefined
                    }
                    aria-label={neighborLabel}
                    aria-pressed={
                      isNeighborTarget ? Boolean(neighbor?.selected) : undefined
                    }
                    className={[
                      "hex-triangle",
                      isActive ? "hex-facet-flipping" : "",
                      isNeighborTarget ? "hex-neighbor-target" : "",
                      isSelectedNeighbor ? "hex-facet-pushed" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    key={triangleIndex}
                    onClick={
                      isNeighborTarget
                        ? () => chooseNeighbor(neighborIndex)
                        : undefined
                    }
                    onKeyDown={
                      canSelect
                        ? (event) => handleNeighborKeyDown(event, neighborIndex)
                        : undefined
                    }
                    role={isNeighborTarget ? "button" : undefined}
                    tabIndex={canSelect ? 0 : -1}
                  >
                    <polygon
                      className="hex-facet-face"
                      fill="url(#silver-metal)"
                      opacity={isColored ? 0 : 1}
                      points={points}
                      stroke={selectedStroke}
                      strokeLinejoin="round"
                      strokeWidth={isSelectedNeighbor ? "5" : "3"}
                    />
                    {(isCenterHex ||
                      isNeighborTarget ||
                      isCorrectHex ||
                      isWrongHex) && (
                      <polygon
                        className="hex-facet-face"
                        fill={facetColor}
                        opacity={isColored ? 1 : 0}
                        points={points}
                        stroke={selectedStroke}
                        strokeLinejoin="round"
                        strokeWidth={isSelectedNeighbor ? "5" : "3"}
                      />
                    )}
                  </g>
                );
              })}
              <polygon
                fill="none"
                points={toPoints(vertices)}
                stroke={
                  isCorrectHex
                    ? "#34d399"
                    : isWrongHex
                      ? "#fb7185"
                      : "#f8fafc"
                }
                strokeOpacity={isCorrectHex || isWrongHex ? "1" : "0.72"}
                strokeWidth={isCorrectHex || isWrongHex ? "3.5" : "1.5"}
              />
            </g>
          );
          })}
        </svg>
      </div>

      <div className="flex min-h-0 w-full flex-col gap-2 md:justify-between">
        <section className="rounded-xl border border-cyan-400/40 bg-slate-950/80 p-3 shadow-[0_0_20px_rgba(34,211,238,0.08)]">
          <span className="inline-flex rounded-full border border-cyan-300/50 bg-cyan-400/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-cyan-200">
            Round objective
          </span>
          <p
            aria-live="polite"
            className="mt-2 min-h-12 text-base font-semibold leading-snug text-white"
          >
            {phaseLabel}
          </p>
        </section>
        <div className="flex justify-center">
          {phase === "levelComplete" ? (
            <div
              aria-hidden="true"
              className="h-[50px] w-[320px] shrink-0 md:h-[300px] md:w-[160px]"
            />
          ) : (
            <AdsterraBanner
              breakpoint={768}
              desktopUnit="160x300"
              mobileUnit="320x50"
            />
          )}
        </div>
        <section
          aria-label="Quick rules"
          className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-3 py-2"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-300">
            Quick rules / legend
          </p>
          <div className="mt-1 grid grid-cols-2 gap-2 text-xs font-semibold leading-snug text-slate-200 md:grid-cols-1">
            <p>
              <span className="text-cyan-300">+{scorePerCorrect} points</span>
              {" "}per correct match
            </p>
            <p>
              <span className="text-rose-300">-1 heart</span>
              {" "}for an incorrect pick
            </p>
          </div>
        </section>
        <div className="flex min-h-20 shrink-0 items-center justify-end md:w-full">
          {phase === "ready" && (
            <button
              className="arcade-launch-button hex-start-button min-w-32 rounded-xl border-b-4 border-indigo-950 px-5 py-3 text-base font-black uppercase tracking-widest shadow-lg shadow-cyan-500/25 active:translate-y-1 active:border-b-0 md:w-full"
              onClick={startRound}
              type="button"
            >
              <span aria-hidden="true" className="mr-2 text-sm">▶</span>
              Start
            </button>
          )}
          {phase === "mistake" && (
            <button
              className="arcade-launch-button hex-start-button min-w-32 rounded-xl border-b-4 border-indigo-950 px-5 py-3 text-base font-black uppercase tracking-widest shadow-lg shadow-cyan-500/25 active:translate-y-1 active:border-b-0 md:w-full"
              onClick={retryRound}
              type="button"
            >
              Retry round
            </button>
          )}
          {phase === "roundComplete" && (
            <button
              className="arcade-launch-button hex-start-button min-w-32 rounded-xl border-b-4 border-indigo-950 px-5 py-3 text-base font-black uppercase tracking-widest shadow-lg shadow-cyan-500/25 active:translate-y-1 active:border-b-0 md:w-full"
              onClick={startNextRound}
              type="button"
            >
              {levelRules.isFinal ? "Next board" : "Next round"}
            </button>
          )}
        </div>
      </div>

      {phase === "levelComplete" && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/80 p-4 pb-20 backdrop-blur-md">
          <section
            aria-labelledby="hexagon-feedback-title"
            aria-modal="true"
            className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border-2 border-cyan-400/60 bg-slate-950 p-5 text-center shadow-2xl shadow-cyan-950/40 sm:p-7"
            role="dialog"
          >
            <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
              Level up
            </p>
            <h2
              className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl"
              id="hexagon-feedback-title"
            >
              {`Level ${nextLevel} unlocked!`}
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-200 sm:text-base">
              {nextLevelObjective}
            </p>
            <div className="mt-6 grid gap-3">
              <button
                autoFocus
                className="arcade-launch-button hex-start-button w-full rounded-xl border-b-4 border-indigo-950 px-5 py-3 text-base font-black uppercase tracking-widest shadow-lg shadow-cyan-500/25 active:border-b-0 active:translate-y-1"
                onClick={startNextLevel}
                type="button"
              >
                {`Start Level ${nextLevel}`}
              </button>
              <Link
                className="rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 text-sm font-bold text-slate-200 transition-colors hover:border-cyan-400 hover:text-white"
                href="/new-game/rules"
                onClick={onLeaveGame}
              >
                Back to rules
              </Link>
            </div>
          </section>
          <div className="absolute inset-x-0 bottom-0 z-[71] flex justify-center bg-[#090A0F]/95 pb-[env(safe-area-inset-bottom)]">
            <AdsterraBanner
              breakpoint={640}
              desktopUnit="468x60"
              mobileUnit="320x50"
            />
          </div>
        </div>
      )}
    </div>
  );
}
