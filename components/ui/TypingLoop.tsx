"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import styles from "@/styles/ui/TypingLoop.module.css";

/**
 * Hero headline (Figma prototype):
 *   START YOUR DIGITAL
 *   GROWTH WITH
 *   <word>
 * The first lines stay put; the last word rolls: it slides up out of its
 * line while the next slides up in from below and settles with a small
 * bounce. THANDORA. → TRUST. → TECHNOLOGY. → … every 2 seconds. Same on
 * desktop and mobile.
 */
const WORDS = ["THANDORA.", "TRUST.", "TECHNOLOGY."] as const;
const STEP_MS = 2000;

/**
 * `compact`: the mobile layout (Figma mobile home): four lines, START YOUR /
 * DIGITAL / GROWTH WITH / <word>, white on dark with the word in blue.
 */
export function TypingLoop({
  className,
  active = true,
  compact = false,
}: {
  className?: string;
  active?: boolean;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (reduce || !active) {
      setWord(0);
      return;
    }
    const id = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [reduce, active]);

  return (
    <p
      className={`${styles.root} ${compact ? styles.compact : ""} ${className ?? ""}`}
      aria-label="Start your digital growth with Thandora."
    >
      {compact ? (
        <>
          <span className={styles.line} aria-hidden>
            START YOUR
          </span>
          <span className={styles.line} aria-hidden>
            DIGITAL
          </span>
        </>
      ) : (
        <span className={styles.line} aria-hidden>
          START YOUR DIGITAL
        </span>
      )}
      <span className={styles.line} aria-hidden>
        <span className={styles.blue}>GROWTH</span> WITH
      </span>
      {/* Rolling word: clipped to its line; the widest word reserves the width. */}
      <span className={`${styles.line} ${styles.word}`} aria-hidden>
        <span className={styles.ghost}>TECHNOLOGY.</span>
        <AnimatePresence initial={false}>
          <motion.span
            key={word}
            className={styles.roll}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.9 }}
          >
            {WORDS[word]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
