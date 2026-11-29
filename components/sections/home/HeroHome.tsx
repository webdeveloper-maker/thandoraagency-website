"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { PillButton } from "@/components/ui/PillButton";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { socials } from "@/content/site";
import { TypingLoop } from "@/components/ui/TypingLoop";
import { ease, scrollRange } from "@/lib/motion";
import { useMedia } from "@/lib/useMedia";
import styles from "@/styles/sections/home/HeroHome.module.css";
import { asset } from "@/lib/asset";

/**
 * Home hero (Figma "Featured service" 624:4121).
 *
 * Desktop: a pinned scroll scene. Scene 1 is the temple arch exactly as in
 * Figma; scrolling hands over to the hidden Figma layer — the typing
 * headline "BECOME THE BRAND PEOPLE REMEMBER." with the king and the stone
 * scholar rising together from the bottom.
 * Mobile / reduced motion: the two scenes simply stack.
 */
export function HeroHome() {
  const wrapRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const pinned = useMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
  const canHover = useMedia("(hover: hover) and (pointer: fine)");

  const { scrollYProgress: p } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });

  // Mouse parallax for the pillars (±8px), desktop only.
  const mx = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 20 });
  const onPointerMove = (e: PointerEvent) => {
    if (!canHover || reduce) return;
    mx.set(((e.clientX / window.innerWidth) * 2 - 1) * 8);
  };

  // Scene 1 exits
  const s1Opacity = useTransform(p, (v) => scrollRange(v, 0.12, 0.34, 1, 0));
  const s1Y = useTransform(p, [0.1, 0.34], [0, -60]);
  const pillarL = useTransform(p, [0.05, 0.34], ["0%", "-55%"]);
  const pillarR = useTransform(p, [0.05, 0.34], ["0%", "55%"]);
  const archY = useTransform(p, [0.05, 0.34], ["0%", "-110%"]);

  // Scene 2 enters
  const s2Opacity = useTransform(p, (v) => scrollRange(v, 0.24, 0.42, 0, 1));
  const typeY = useTransform(p, [0.28, 0.46], [40, 0]);
  // Figures: as scene 2 arrives they play a quick zig-zag entrance — the
  // king slides in from the right, then the stone bust from the left behind
  // him — and leave again if the visitor scrolls back. The
  // in/out thresholds differ a little so it never flickers at the edge.
  const [figuresIn, setFiguresIn] = useState(false);
  useMotionValueEvent(p, "change", (v) => {
    if (v > 0.34) setFiguresIn(true);
    else if (v < 0.3) setFiguresIn(false);
  });

  const live = pinned && !reduce;

  // Mobile (Figma mobile home): a loading sequence, no scrolling needed. The
  // copy appears, the pillar slides in, then the king rises, then the stone
  // bust behind him (timings from the prototype).
  const mobile = useMedia("(max-width: 767px)");
  const rise = (delay: number, from = "110%") => ({
    initial: reduce ? false : { y: from },
    animate: { y: "0%" },
    transition: { duration: 0.9, ease: ease.out, delay },
  });

  return (
    <section ref={wrapRef} className={styles.wrap} aria-label="Introduction">
      <div className={styles.stage} onPointerMove={onPointerMove}>
        {/* Scene 1 — temple arch */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.bg} src={asset("/images/home/hero/hero-bg.avif")} alt="" width={1440} height={910} fetchPriority="high" />

        <motion.div className={styles.scene1} style={live ? { opacity: s1Opacity } : undefined}>
          <motion.div
            className={`${styles.pillar} ${styles.pillarLeft}`}
            initial={reduce ? false : { opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: ease.out }}
          >
            <motion.div className={styles.pillarScroll} style={live ? { x: pillarL } : undefined}>
              <motion.img
                src={asset("/images/home/hero/hero-pillar.avif")}
                alt=""
                width={577}
                height={923}
                fetchPriority="high"
                style={live ? { x: smx } : undefined}
              />
            </motion.div>
          </motion.div>
          <motion.div
            className={`${styles.pillar} ${styles.pillarRight}`}
            initial={reduce ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: ease.out }}
          >
            <motion.div className={styles.pillarScroll} style={live ? { x: pillarR } : undefined}>
              <motion.img
                src={asset("/images/home/hero/hero-pillar.avif")}
                alt=""
                width={577}
                height={923}
                fetchPriority="high"
                style={live ? { x: smx } : undefined}
              />
            </motion.div>
          </motion.div>
          <motion.div className={styles.arch} style={live ? { y: archY } : undefined}>
            {/* Painted with border-image (see the CSS): the carved brackets
                keep their shape and the beam between them repeats, so the
                arch always reaches both pillars whatever the screen width. */}
            <motion.span
              className={styles.archFill}
              initial={reduce ? false : { opacity: 0, y: -24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: ease.out }}
            />
          </motion.div>

          <motion.div className={styles.content} style={live ? { y: s1Y } : undefined}>
            <motion.img
              className={styles.logo}
              src={asset("/images/brand/brand-logo-stacked.avif")}
              alt="Thandora — Whoever has ears, let them hear."
              width={521}
              height={449}
              fetchPriority="high"
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: ease.out, delay: 0.15 }}
            />
            <h1 className={styles.headline}>
              <motion.span
                className={styles.line}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.35 }}
              >
                Make Your <span className="t-blue">Brand</span> heard,
              </motion.span>
              <motion.span
                className={styles.line}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.45 }}
              >
                Make Your <span className="t-navy">Business</span> <span className="t-blue">Grow.</span>
              </motion.span>
            </h1>
            <motion.p
              className={styles.sub}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.out, delay: 0.55 }}
            >
              We help businesses stand out in the digital world through strategic marketing, creative solutions and
              powerful digital experience
            </motion.p>
            <motion.div
              className={styles.cta}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: ease.out, delay: 0.65 }}
            >
              <PillButton href="/contact/" size="sm">
                Let’s Talk
              </PillButton>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scene 2 — typing headline (hidden layer in Figma) */}
        <motion.div className={styles.scene2} style={live ? { opacity: s2Opacity } : undefined} aria-hidden={live ? undefined : true}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.bg} src={asset("/images/home/hero/hero2-bg.avif")} alt="" width={1440} height={910} loading="eager" fetchPriority="low" />
          <motion.div className={styles.typing} style={live ? { y: typeY } : undefined}>
            <TypingLoop active={!mobile} />
          </motion.div>
          {/* Socials under the headline and the scroll cue (Figma). */}
          <motion.ul className={styles.socials} style={live ? { y: typeY } : undefined}>
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={live ? undefined : -1}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={s.iconSize.w} height={s.iconSize.h} loading="lazy" />
                  <span className={styles.handle}>
                    <span className={styles.handleLabel}>{s.label}</span>
                    <span className={styles.handleValue}>{s.handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
          <ScrollCue className={styles.scrollCue} />
          {/* King at his desk with the stone bust behind (Figma). */}
          <div className={styles.figures}>
            <motion.img
              className={styles.scholar}
              initial={reduce ? false : { x: "-45%", y: "12%", opacity: 0 }}
              animate={!live || figuresIn ? { x: "0%", y: "0%", opacity: 1 } : { x: "-45%", y: "12%", opacity: 0 }}
              transition={{ duration: 0.7, ease: ease.out, delay: figuresIn ? 0.3 : 0 }}
              src={asset("/images/home/hero/hero2-scholar.avif")}
              alt=""
              width={382}
              height={597}
              loading="eager"
              fetchPriority="low"
            />
            <motion.img
              className={styles.king}
              initial={reduce ? false : { x: "22%", y: "12%", opacity: 0 }}
              animate={!live || figuresIn ? { x: "0%", y: "0%", opacity: 1 } : { x: "22%", y: "12%", opacity: 0 }}
              transition={{ duration: 0.65, ease: ease.out }}
              src={asset("/images/home/hero/hero2-king.avif")}
              alt=""
              width={880}
              height={557}
              loading="eager"
              fetchPriority="low"
            />
          </div>
        </motion.div>
      </div>

      {/* Tablet+ with reduced motion: scene 2 as its own block */}
      <div className={styles.stacked}>
        <TypingLoop active={!mobile} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/home/hero/hero2-king.avif")} alt="" width={880} height={557} loading="eager" fetchPriority="low" />
      </div>

      {/* Mobile hero (phones only; the desktop stage above is hidden there). */}
      <div className={styles.mobile}>
        <div className={styles.mPin}>
          <div className={styles.mStage}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.mBg} src={asset("/images/home/hero/hero2-bg.avif")} alt="" width={1440} height={910} />
            <motion.img
              className={styles.mPillar}
              src={asset("/images/home/hero/hero-pillar.avif")}
              alt=""
              width={577}
              height={923}
              initial={reduce ? false : { opacity: 0, x: "25%" }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: ease.out, delay: 0.2 }}
            />
            <div className={styles.mCopy}>
              <motion.h1
                className={styles.mHeadline}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: ease.out, delay: 0.15 }}
              >
                Make Your
                <br />
                <span className="t-blue">Brand</span> heard,
                <br />
                Make Your
                <br />
                <span className="t-navy">Business</span> <span className="t-blue">Grow.</span>
              </motion.h1>
              <motion.p
                className={styles.mSub}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.35 }}
              >
                We help businesses stand out in the digital world through strategic marketing, creative solutions and
                powerful digital experience
              </motion.p>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ease.out, delay: 0.5 }}
              >
                <PillButton href="/contact/" size="sm" className={styles.mCta}>
                  Let’s Talk
                </PillButton>
              </motion.div>
            </div>
            <motion.img
              className={styles.mBust}
              src={asset("/images/home/hero/hero2-scholar.avif")}
              alt=""
              width={382}
              height={597}
              {...rise(1.5, "140%")}
            />
            <motion.img
              className={styles.mKing}
              src={asset("/images/home/hero/hero2-king.avif")}
              alt=""
              width={880}
              height={557}
              {...rise(0.7)}
            />
            <p className={styles.mCue} aria-hidden>
              Scroll to explore <span>↓</span>
            </p>
          </div>
        </div>

        {/* Dark block under the hero: typing headline + intro (Figma mobile). */}
        <div className={styles.mDark}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.mDarkBg} src={asset("/images/home/hero/hero2-bg.avif")} alt="" width={1440} height={910} loading="lazy" />
          <div className={styles.mDarkCopy}>
            <TypingLoop compact active={mobile} className={styles.mTyping} />
            <h2 className={styles.mTitle}>Building Brands That People Actually Notice</h2>
            <p className={styles.mBody}>
              We help businesses stand out in the digital world through strategic marketing, creative solutions and
              powerful digital experiences.
            </p>
            <PillButton href="/services/" className={styles.mButton}>
              Explore Services
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
