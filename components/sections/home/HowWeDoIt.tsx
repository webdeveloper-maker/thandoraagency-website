"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { processSteps } from "@/content/home";
import { GridDecor, Mandala } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { scrollRange } from "@/lib/motion";
import { u } from "@/lib/u";
import { useMedia } from "@/lib/useMedia";
import styles from "@/styles/sections/home/HowWeDoIt.module.css";
import { asset } from "@/lib/asset";

/** Temple frame shown for each step (the step 4 file is the finished temple). */
const FRAME_ORDER = [0, 1, 2, 4, 3];
const finished = processSteps[FRAME_ORDER[FRAME_ORDER.length - 1]].image;
const last = processSteps.length - 1;

/*
 * Scroll timeline of the pinned section (0 → 1), as in the Figma prototype:
 *   0    – 0.10  rest: the finished temple, the note and its arrow
 *   0.10 – 0.30  the temple splits: the earlier stages appear behind it and
 *                spread right into a row, which settles onto its ground line
 *   0.33 – 0.93  the row travels left, step by step, ending on step 5
 * Scrolling back up reverses it: the row closes up into the full temple.
 */
const SPLIT = [0.1, 0.3] as const;
const ROW = [0.33, 0.93] as const;
/** At rest the full temple stands 100 Figma px lower than the row's ground
 *  line (Figma used 232 to clear the intro, which now sits above the
 *  scene)... */
const DROP = 100;
/** ...at the same size as a step (Figma frame). */
const REST_SCALE = 1;
/** Figma px → CSS length in the pinned frame's units. */
const fu = (px: number) => `calc(${px} * var(--u))`;

type ColProps = {
  i: number;
  split: MotionValue<number>;
  textOpacity: MotionValue<number>;
  live: boolean;
  state: string;
  current: boolean;
};

/** One step: its temple stage, title and line. Stacked on the temple at rest. */
function StepCol({ i, split, textOpacity, live, state, current }: ColProps) {
  const s = processSteps[i];
  // "Step 1 - Discover & Understand": desktop shows it whole; phones show
  // "01 Discover & Understand" (Figma mobile).
  const m = s.title.match(/^Step (\d+) - (.*)$/);
  const frame = processSteps[FRAME_ORDER[i]].image;
  // At rest every column sits on the first column's spot (stacked).
  // (--col / --gap: column width and gap, set in the stylesheet.)
  const x = useTransform(split, (t) => `calc(${-(1 - t) * i} * (var(--col) + var(--gap)))`);
  // The finished temple (last column) shows at rest; the earlier stages
  // switch on, fully solid, the moment the split begins (they start hidden
  // right behind it). A gradual fade left them see-through while they slid
  // out, which read as a blurry ghost of the temple.
  const imgOpacity = useTransform(split, (t) => (i === last || t > 0.005 ? 1 : 0));

  return (
    <motion.li
      className={`${styles.col} ${state}`}
      style={live ? { x, zIndex: i } : undefined}
      aria-current={current ? "step" : undefined}
    >
      <motion.div className={styles.figure} style={live ? { opacity: imgOpacity } : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={frame.src} alt="" width={frame.w} height={frame.h} loading="eager" fetchPriority="low" />
      </motion.div>
      <motion.div style={live ? { opacity: textOpacity } : undefined}>
        <h3>
          {m ? (
            <>
              <span className={styles.stepNum}>{m[1].padStart(2, "0")} </span>
              <span className={styles.stepPrefix}>Step {m[1]} - </span>
              {m[2]}
            </>
          ) : (
            s.title
          )}
        </h3>
        <p>{s.body}</p>
      </motion.div>
    </motion.li>
  );
}

/**
 * "How we do it" (Figma "Frame 2085665682"). Desktop pins the section. At
 * rest it shows the finished temple with the note "…like this"; scrolling
 * down splits the temple into its five building stages, which spread into a
 * row and walk sideways step by step. Steps reached stay solid, the ones
 * ahead are faded.
 * Phones: the same scroll scene at phone size (Figma mobile home).
 * Tablet / reduced motion: a swipeable row of steps, then the finished temple.
 */
export function HowWeDoIt() {
  const ref = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLOListElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // Pinned on desktop and on phones (Figma mobile home); tablets swipe.
  const live =
    useMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference), (max-width: 767px) and (prefers-reduced-motion: no-preference)",
    ) && !reduce;
  const phone = useMedia("(max-width: 767px)");
  // Phones: the temple rests large (1.15x, nearly the screen width) and only
  // a little lower.
  const restDrop = phone ? 61 : DROP;
  const restScale = phone ? 1.15 : REST_SCALE;
  // Phones: grow from the column's centre so the big temple stays centred.
  const originX = phone ? 291.5 : 583;
  const [active, setActive] = useState(0);
  // Left one of the two full steps on screen (the next one peeks in, faded).
  const [left, setLeft] = useState(0);
  const [spread, setSpread] = useState(false);
  const travel = useMotionValue(0);

  // How far the row travels so the last step's right edge stops at the
  // frame's right margin, measured from the layout.
  useLayoutEffect(() => {
    if (!live) return;
    const measure = () => {
      const row = rowRef.current;
      const end = endRef.current;
      const cols = row?.children;
      if (!row || !end || !cols || cols.length < 2) return;
      const lastCol = cols[cols.length - 1] as HTMLElement;
      travel.set(Math.max(0, row.offsetLeft + lastCol.offsetLeft + lastCol.offsetWidth - end.offsetLeft));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [live, travel]);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const split = useTransform(p, (v) => scrollRange(v, SPLIT[0], SPLIT[1], 0, 1));
  const rowT = useTransform(p, (v) => scrollRange(v, ROW[0], ROW[1], 0, 1));
  const rowX = useTransform([rowT, travel], ([t, dist]: number[]) => -t * dist);
  const rowY = useTransform(split, (t) => fu((1 - t) * restDrop));
  const rowScale = useTransform(split, (t) => 1 + (1 - t) * (restScale - 1));
  // The note and arrow leave before the temple starts to split, so they
  // never point at a temple that has moved away.
  const noteOpacity = useTransform(p, (v) => scrollRange(v, 0.05, 0.095, 1, 0));
  const noteY = useTransform(p, (v) => scrollRange(v, 0.05, 0.095, 0, 24));
  const textOpacity = useTransform(p, (v) => scrollRange(v, 0.24, 0.3, 0, 1));
  // Bottom-of-screen progress line (as on the Services page): fills over the
  // whole sequence, shown only while it plays.
  const barOpacity = useTransform(p, (v) => (v <= 0.001 ? 0 : scrollRange(v, 0.97, 1, 1, 0)));
  const barScale = p;

  useMotionValueEvent(split, "change", (t) => setSpread(t >= 0.98));
  useMotionValueEvent(rowT, "change", (t) => {
    if (!live) return;
    setActive(Math.min(last, Math.round(t * last)));
    // Which step is at the left of the screen, from the row's real offset.
    const cols = rowRef.current?.children;
    const pitch = cols && cols.length > 1 ? (cols[1] as HTMLElement).offsetLeft - (cols[0] as HTMLElement).offsetLeft : 0;
    setLeft(pitch ? Math.min(last - 1, Math.round((t * travel.get()) / pitch)) : 0);
  });

  return (
    <section className={styles.section} aria-labelledby="how-title">
      {/* Heading and copy: a block of their own, above the temple scene. */}
      <div className={styles.intro}>
        <SectionTitle id="how-title" lead="How we do" highlight="it" className={styles.title} />
        <div>
          <Reveal>
            <p className={styles.copy}>
              Every successful digital journey starts with the right strategy. At <b>THANDORA</b>, we follow a
              structured and creative approach to understand your business, develop effective digital strategies and
              bring your brand closer to its goals.
            </p>
          </Reveal>
        </div>
      </div>

      {/* The temple scene, pinned on desktop and phones. */}
      <div ref={ref} className={styles.scene}>
        <div className={styles.stage}>
          <Mandala
            src={asset("/images/decor/union-how.svg")}
            width={959.728}
            height={893.766}
            style={{ left: u(248), top: u(-78.42), width: u(1257.131), height: u(1227.399) }}
          />
          <GridDecor style={{ left: u(801.47), top: u(461.47) }} scale={777.055 / 714} />

          <div className={styles.rowWrap}>
            <motion.ol
              ref={rowRef}
              className={styles.row}
              style={live ? { x: rowX, y: rowY, scale: rowScale, transformOrigin: `calc(${originX} * var(--k)) calc(592 * var(--k))` } : undefined}
              aria-label="Our process"
            >
              {processSteps.map((s, i) => (
                <StepCol
                  key={s.title}
                  i={i}
                  split={split}
                  textOpacity={textOpacity}
                  live={live}
                  state={!live || !spread || i <= left + 1 ? styles.reached : styles.ahead}
                  current={live && spread && i === active}
                />
              ))}
            </motion.ol>
            {live && !phone && (
              <motion.div className={styles.progress} style={{ opacity: barOpacity }} aria-hidden>
                <motion.span style={{ scaleX: barScale }} />
              </motion.div>
            )}
          </div>
          {/* Where the last step's right edge stops (frame x 1405). */}
          <div ref={endRef} className={styles.rowEnd} aria-hidden />

          {/* Finished temple for the unpinned layout (desktop builds it from the row). */}
          <div className={styles.temple}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={finished.src} alt="" width={finished.w} height={finished.h} loading="lazy" />
          </div>

          <motion.div
            className={styles.noteWrap}
            style={live ? { opacity: noteOpacity, y: noteY } : undefined}
          >
            <p className={styles.note}>
              Our <span className="t-navy">strategic approach</span> will help you builds your brands that stand strong, last
              generations, and remain unforgettable, like this
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.arrow} src={asset("/images/decor/arrow-curl.avif")} alt="" width={196} height={116} aria-hidden />
            {/* Phones (Figma mobile): a smooth curve from the temple's foot down to the note. */}
            <svg className={styles.phoneArrow} viewBox="0 0 62 96" fill="none" aria-hidden>
              <path d="M40 3C60 26 62 62 14 88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M14 88l13-1.5M14 88l5-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
