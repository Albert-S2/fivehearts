"use client";

import { useEffect, useRef, useState } from "react";

const RING_LETTERS = [..."WORDWIREWORDWIRE"];
const SEQUENCE_INTERVAL_MS = 650;

export default function WordWireRing() {
  const [revealedLetters, setRevealedLetters] = useState(() =>
    RING_LETTERS.map(() => false),
  );
  const [isRunning, setIsRunning] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const nextIndexRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return undefined;

    const intervalId = window.setInterval(() => {
      const nextIndex = nextIndexRef.current;
      if (nextIndex >= RING_LETTERS.length) {
        setIsRunning(false);
        return;
      }

      setActiveIndex(nextIndex);
      setRevealedLetters((current) =>
        current.map((isRevealed, index) => isRevealed || index === nextIndex),
      );
      nextIndexRef.current = nextIndex + 1;

      if (nextIndexRef.current === RING_LETTERS.length) {
        setIsRunning(false);
      }
    }, SEQUENCE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  function toggleSequence() {
    if (isRunning) {
      setIsRunning(false);
      return;
    }

    if (nextIndexRef.current >= RING_LETTERS.length) {
      nextIndexRef.current = 0;
      setActiveIndex(-1);
      setRevealedLetters(RING_LETTERS.map(() => false));
    }

    setIsRunning(true);
  }

  function toggleCircle(index) {
    if (isRunning) return;

    setRevealedLetters((current) =>
      current.map((isRevealed, circleIndex) =>
        circleIndex === index ? !isRevealed : isRevealed,
      ),
    );
  }

  const hasRevealedLetters = revealedLetters.some(Boolean);
  const statusText = isRunning
    ? "Revealing letters clockwise. Press Stop to pause."
    : activeIndex >= 0 && activeIndex < RING_LETTERS.length - 1
      ? "Sequence paused. Press Resume to continue."
      : activeIndex === RING_LETTERS.length - 1
        ? "All letters revealed. Press Start to replay."
        : hasRevealedLetters
          ? "Tap a circle to flip it back, or press Start."
          : "Tap a circle to preview it, or press Start.";

  return (
    <div className="mt-6 w-full">
      <div aria-label="WordWire ring of 16 letters" className="wordwire-ring">
        <div aria-hidden="true" className="wordwire-ring-track" />
        {RING_LETTERS.map((letter, index) => {
          const angle = (index / RING_LETTERS.length) * Math.PI * 2 - Math.PI / 2;
          const left = 50 + Math.cos(angle) * 43;
          const top = 50 + Math.sin(angle) * 43;
          const isRevealed = revealedLetters[index];

          return (
            <button
              aria-current={activeIndex === index ? "step" : undefined}
              aria-label={
                isRevealed
                  ? `Circle ${index + 1}, letter ${letter}. Flip to hide it.`
                  : `Circle ${index + 1}. Flip to reveal its letter.`
              }
              aria-pressed={isRevealed}
              className={[
                "wordwire-ring-circle",
                isRevealed ? "wordwire-ring-circle--revealed" : "",
                activeIndex === index ? "wordwire-ring-circle--active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={isRunning}
              key={index}
              onClick={() => toggleCircle(index)}
              style={{ left: `${left}%`, top: `${top}%` }}
              type="button"
            >
              <span className="wordwire-ring-card">
                <span aria-hidden="true" className="wordwire-ring-face wordwire-ring-front" />
                <span aria-hidden="true" className="wordwire-ring-face wordwire-ring-back">
                  {letter}
                </span>
              </span>
            </button>
          );
        })}

        <section
          aria-label="Word clue"
          className="wordwire-ring-clue"
        >
          <p className="wordwire-clue-title text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200 sm:text-xs">
            Find the word
          </p>
          <p className="wordwire-clue-copy mt-2 text-xs font-semibold leading-snug text-slate-100 sm:text-sm">
            Clue will appear here
          </p>
        </section>
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <button
          aria-pressed={isRunning}
          className="wordwire-start-button arcade-launch-button min-w-36 rounded-xl px-8 py-3 text-sm font-black uppercase tracking-widest"
          onClick={toggleSequence}
          type="button"
        >
          {isRunning ? "Stop" : activeIndex >= 0 && activeIndex < RING_LETTERS.length - 1 ? "Resume" : "Start"}
        </button>
        <p className="wordwire-status text-center text-xs leading-5 text-slate-400" role="status">
          {statusText}
        </p>
      </div>
    </div>
  );
}
