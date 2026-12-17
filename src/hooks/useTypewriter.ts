import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

// ─── Identity States Config ──────────────────────────────────────────────────
interface TypewriterStateConfig {
  firstWordKey: string;
  secondWordKey: string;
  prefixKey: string;
}

const STATES_CONFIG: TypewriterStateConfig[] = [
  {
    firstWordKey: "hero.typewriter.state0.firstWord",
    secondWordKey: "hero.typewriter.state0.secondWord",
    prefixKey: "hero.typewriter.state0.prefix",
  },
  {
    firstWordKey: "hero.typewriter.state1.firstWord",
    secondWordKey: "hero.typewriter.state1.secondWord",
    prefixKey: "hero.typewriter.state1.prefix",
  },
  {
    firstWordKey: "hero.typewriter.state2.firstWord",
    secondWordKey: "hero.typewriter.state2.secondWord",
    prefixKey: "hero.typewriter.state2.prefix",
  },
  {
    firstWordKey: "hero.typewriter.state3.firstWord",
    secondWordKey: "hero.typewriter.state3.secondWord",
    prefixKey: "hero.typewriter.state3.prefix",
  },
];

// ─── Timing (ms) ─────────────────────────────────────────────────────────────
const TYPE_SPEED = 70;
const ERASE_SPEED = 36;
const PAUSE_AFTER_TYPED = 2400;
const GAP_BEFORE_NEXT = 320;

type Phase =
  | "typing-first"
  | "typing-second"
  | "pause"
  | "erasing-second"
  | "erasing-first"
  | "gap";

/**
 * Splits a string into grapheme clusters using Intl.Segmenter so Arabic
 * diacritics / ligatures and multi-codepoint glyphs never split mid-cluster.
 */
function splitGraphemes(text: string, locale: string): string[] {
  if (!text) return [];
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

export interface TypewriterResult {
  displayedFirst: string;
  displayedSecond: string;
  prefix: string;
  isTypingComplete: boolean;
  cursorOn: "first" | "second" | "none";
}

export function useTypewriter(): TypewriterResult {
  const { t, i18n } = useTranslation();
  const locale = i18n.language || "en";

  const [stateIndex, setStateIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("pause");

  const config = STATES_CONFIG[stateIndex];
  const fullFirst = t(config.firstWordKey);
  const fullSecond = t(config.secondWordKey);
  const prefix = t(config.prefixKey);

  const firstGraphemes = useMemo(
    () => splitGraphemes(fullFirst, locale),
    [fullFirst, locale]
  );
  const secondGraphemes = useMemo(
    () => splitGraphemes(fullSecond, locale),
    [fullSecond, locale]
  );

  // Store grapheme counts instead of slicing inside setState updaters (StrictMode-safe)
  const [firstCount, setFirstCount] = useState(firstGraphemes.length);
  const [secondCount, setSecondCount] = useState(secondGraphemes.length);

  // Reset cleanly on language or state string change
  useEffect(() => {
    setStateIndex(0);
    setFirstCount(splitGraphemes(t(STATES_CONFIG[0].firstWordKey), locale).length);
    setSecondCount(splitGraphemes(t(STATES_CONFIG[0].secondWordKey), locale).length);
    setPhase("pause");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  useEffect(() => {
    let delay = TYPE_SPEED;
    if (phase === "pause") delay = PAUSE_AFTER_TYPED;
    else if (phase === "erasing-first" || phase === "erasing-second") delay = ERASE_SPEED;
    else if (phase === "gap") delay = GAP_BEFORE_NEXT;

    const timer = window.setTimeout(() => {
      switch (phase) {
        case "typing-first": {
          if (firstCount < firstGraphemes.length) {
            setFirstCount((c) => c + 1);
          } else {
            setPhase("typing-second");
          }
          break;
        }
        case "typing-second": {
          if (secondCount < secondGraphemes.length) {
            setSecondCount((c) => c + 1);
          } else {
            setPhase("pause");
          }
          break;
        }
        case "pause": {
          setPhase("erasing-second");
          break;
        }
        case "erasing-second": {
          if (secondCount > 0) {
            setSecondCount((c) => c - 1);
          } else {
            setPhase("erasing-first");
          }
          break;
        }
        case "erasing-first": {
          if (firstCount > 0) {
            setFirstCount((c) => c - 1);
          } else {
            setPhase("gap");
          }
          break;
        }
        case "gap": {
          setStateIndex((i) => (i + 1) % STATES_CONFIG.length);
          setFirstCount(0);
          setSecondCount(0);
          setPhase("typing-first");
          break;
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, firstCount, secondCount, firstGraphemes.length, secondGraphemes.length]);

  const displayedFirst = firstGraphemes.slice(0, firstCount).join("");
  const displayedSecond = secondGraphemes.slice(0, secondCount).join("");

  const isTypingComplete = phase === "pause";
  const cursorOn: TypewriterResult["cursorOn"] =
    phase === "typing-first" || phase === "erasing-first"
      ? "first"
      : phase === "typing-second" || phase === "erasing-second"
        ? "second"
        : "none";

  return {
    displayedFirst,
    displayedSecond,
    prefix,
    isTypingComplete,
    cursorOn,
  };
}
