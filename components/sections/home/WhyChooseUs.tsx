"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { whyReasons } from "@/content/home";
import { GridDecor } from "@/components/ui/Decor";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ease, scrollRange } from "@/lib/motion";
import { u } from "@/lib/u";
import { useMedia } from "@/lib/useMedia";
import styles from "@/styles/sections/home/WhyChooseUs.module.css";
import { asset } from "@/lib/asset";

/**
 * "Why choose Us." (Figma "Desktop - 35", Variant2 → Default).
 * Desktop, at full design scale in two parts: the heading and copy scroll
 * normally; then the band below (cards + the two sculptures, Figma y 423 →
 * 1115) pins to the bottom of the screen, so the sculptures stand on its
 * edge as in Figma. They slide in as the band appears; then the six reason
 * cards scroll sideways between them.
 * Phones: the same idea (Figma mobile home): the heading holds above the
 * band while the cards slide across between the sculptures.
 * Tablet / reduced motion: a swipeable card row.
 *
 * Images load eagerly (low priority): the stage clips them with overflow:hidden
 * while they slide in, and native lazy-loading never fires for clipped images,
 * so they would pop in blank.
 */
export function WhyChooseUs() {
  const pinRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Phones: the heading sticks above the band (CSS reads its height).
  useLayoutEffect(() => {
    const top = topRef.current;
    const sec = sectionRef.current;
    if (!top || !sec) return;
    const set = () => sec.style.setProperty("--intro-h", `${top.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(top);
    return () => ro.disconnect();
  }, []);
  const reduce = useReducedMotion();
  // Pinned on desktop and on phones (Figma mobile home); tablets swipe.
  const pinned = useMedia(
    "(min-width: 1024px) and (prefers-reduced-motion: no-preference), (max-width: 767px) and (prefers-reduced-motion: no-preference)",
  );
  const phone = useMedia("(max-width: 767px)");
  const live = pinned && !reduce;
  const [travel, setTravel] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const strip = stripRef.current;
      if (!strip) return;
      // The row ends with the last card centred between the two sculptures
      // (sage's right edge at frame x 460, young's left at 890), not tucked
      // behind the right one. Cards are 582 Figma px wide on desktop.
      const lastCard = strip.lastElementChild as HTMLElement | null;
      const viewport = strip.parentElement;
      if (!lastCard || !viewport) return;
      // Phones: each card in turn comes to where the first one starts.
      if (window.matchMedia("(max-width: 767px)").matches) {
        const first = strip.firstElementChild as HTMLElement;
        setTravel(Math.max(0, lastCard.offsetLeft - first.offsetLeft));
        return;
      }
      const unit = lastCard.offsetWidth / 582; // px per Figma px
      const lastLeft = viewport.getBoundingClientRect().left + lastCard.offsetLeft;
      setTravel(Math.max(0, lastLeft - ((460 + 890) / 2 - 291) * unit));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [live, travel, phone]);

  const { scrollY } = useScroll();
  // Read live from the layout on each scroll frame: sections above can change
  // height after mount (other pinned sections measure themselves), so a
  // position stored at load would go stale.
  const p = useTransform(scrollY, () => {
    const pin = pinRef.current;
    const rail = railRef.current;
    if (!pin || !rail) return 0;
    const stickTop = parseFloat(getComputedStyle(rail).top) || 0;
    const len = Math.max(1, pin.offsetHeight - rail.offsetHeight);
    return Math.min(1, Math.max(0, (stickTop - pin.getBoundingClientRect().top) / len));
  });
  // While pinned the scroll only moves the cards (short holds at both ends).
  const stripX = useTransform(p, (v) => -scrollRange(v, 0.04, 0.96, 0, 1) * travel);
  // The sculptures and cards arrive each time the band scrolls into view, so
  // it is never empty on screen. Triggered by the band itself: the sculptures start
  // pushed outside it, where its overflow clips them, so they could never
  // reach an in-view threshold of their own.
  // Not `once`: they slide back out when the band leaves the screen, so the
  // entrance plays again every time the visitor scrolls back to it.
  const bandIn = useInView(railRef, { amount: 0.3 });
  // The start state is set on the first render whatever the screen size:
  // `live` is false on that render (media query not read yet), and motion
  // only applies `initial` once, so gating it on `live` left the figures
  // already in place with nothing to animate. Without the pinned layout
  // (mobile, reduced motion) they simply show at rest.
  const rest = { x: 0, y: 0, opacity: 1 };
  const enter = (from: Record<string, string | number>, delay = 0) => ({
    initial: reduce ? false : from,
    animate: !live || bandIn ? rest : from,
    transition: { duration: live ? 1.1 : 0, ease: ease.out, delay: live ? delay : 0 },
  });

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="why-title">
      <div ref={topRef} className={styles.top}>
        <GridDecor style={{ left: u(-193), top: u(72) }} />
        <GridDecor style={{ left: u(838), top: u(-271) }} />

        <div className={styles.head}>
          <SectionTitle id="why-title" lead="Why choose" highlight="Us." />
          <Reveal>
            <p className={styles.copy}>
              At <b>THANDORA</b>, we believe great digital marketing starts with understanding your business. We combine
              creative thinking, strategic planning and innovative digital solutions to help brands build a stronger
              online presence and move towards their goals.
            </p>
          </Reveal>
          {/* Phones only (Figma mobile home). */}
          <PillButton href="/services/" className={styles.mobileCta}>
            Explore Services
          </PillButton>
        </div>
      </div>

      <div
        ref={pinRef}
        className={styles.pin}
        style={live ? { height: `calc(var(--band-h) + ${Math.round(travel * 1.1)}px)` } : undefined}
      >
        <div ref={railRef} className={styles.stage}>
          <motion.div className={styles.viewport} {...enter({ opacity: 0, y: 80 }, 0.3)}>
            <motion.ul ref={stripRef} className={styles.strip} style={live ? { x: stripX } : undefined}>
              {whyReasons.map((r, i) => (
                <li key={r.title} className={styles.card}>
                  <picture>
                    {/* Phones: the mobile design's pre-blurred card photo. */}
                    <source media="(max-width: 767px)" srcSet={r.mImage} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={r.image} alt="" width={582} height={582} loading="eager" fetchPriority="low" />
                  </picture>
                  <div className={styles.cardText}>
                    <h3>{r.title}</h3>
                    <p style={{ fontWeight: i === 0 ? 600 : 700 }}>{r.body}</p>
                  </div>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div className={styles.sage} {...enter({ x: "-70%", y: "45%", opacity: 0 })} aria-hidden>
            <picture>
              <source media="(max-width: 767px)" srcSet={asset("/images/home/why-choose-us/why-sage-mobile.avif")} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/home/why-choose-us/why-sage.avif")} alt="" width={465} height={643} loading="eager" fetchPriority="low" />
            </picture>
          </motion.div>
          <motion.div className={styles.young} {...enter({ x: "65%", y: "45%", opacity: 0 }, 0.1)} aria-hidden>
            <picture>
              <source media="(max-width: 767px)" srcSet={asset("/images/home/why-choose-us/why-young-mobile.avif")} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/images/home/why-choose-us/why-young.avif")} alt="" width={599} height={658} loading="eager" fetchPriority="low" />
            </picture>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
