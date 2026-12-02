import type { Metadata } from "next";
import { GridDecor } from "@/components/ui/Decor";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import { asset } from "@/lib/asset";
import { pageMetadata } from "@/lib/seo";
import styles from "@/styles/pages/coming-soon.module.css";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Coming soon",
    path: "/coming-soon/",
    description: "This part of the Thandora website is on its way.",
  }),
  // A placeholder: keep it out of search results.
  robots: { index: false, follow: true },
};

/**
 * Placeholder for links whose pages don't exist yet (each service's own
 * page, the blog, …). Points visitors back to the services and to contact.
 */
export default function ComingSoonPage() {
  return (
    <section className={styles.page} aria-labelledby="coming-soon-title">
      <GridDecor className={styles.gridA} />
      <GridDecor className={styles.gridB} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.symbol} src={asset("/images/brand/carved-symbol.svg")} alt="" width={858} height={813} aria-hidden />

      <div className={styles.inner}>
        <Reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.mark} src={asset("/images/brand/brand-logo-stacked.avif")} alt="Thandora" width={398} height={352} />
        </Reveal>
        <Reveal delay={0.08}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden /> Coming soon
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <h1 id="coming-soon-title" className={styles.title}>
            Something <span className="t-blue">remarkable</span> is being built here.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.copy}>
            We&apos;re still carving this page. In the meantime, explore what we do or tell us about your brand — we
            reply within 24 hours.
          </p>
        </Reveal>
        <Reveal delay={0.26} className={styles.actions}>
          <PillButton href="/services/">Explore Services</PillButton>
          <PillButton href="/contact/" variant="outline">
            Let’s Talk
          </PillButton>
        </Reveal>
      </div>
    </section>
  );
}
