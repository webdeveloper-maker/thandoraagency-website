import { caseStudies } from "@/content/pages";
import { PillButton } from "@/components/ui/PillButton";
import { Reveal } from "@/components/ui/Reveal";
import styles from "@/styles/sections/services/ServicesInAction.module.css";

/**
 * "Services in Action" (anchor target for the Work link): two project cards
 * (Figma exports, caption drawn in), then "All blogs". Continues the
 * black "What we Do." section and fades into the blue CTA band.
 */
export function ServicesInAction() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.head}>
        <p className={styles.eyebrow}>Services in Action</p>
        <Reveal>
          <h2 id="work-title" className={styles.title}>
            <span className={styles.desk}>
              See how the system works
              <br />
              in real projects.
            </span>
            {/* Phones (Figma mobile services): title case, "Real Projects." blue. */}
            <span className={styles.phone}>
              See How The System Works In <span className="t-blue">Real Projects.</span>
            </span>
          </h2>
        </Reveal>
      </div>

      <ul className={styles.cards}>
        {caseStudies.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.08} className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt="" width={583} height={585} loading="lazy" />
            {/* Desktop: the caption is drawn in the image, so this is for
                screen readers only. Phones show it as a white panel under a
                crop of the photo (Figma mobile services). */}
            <div className={styles.panel}>
              <h3>{c.client}</h3>
              <p className={styles.flow}>{c.flow.join(" → ")}</p>
              <p className={styles.label}>{c.label}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className={styles.actions}>
        {/* The blog isn't built yet: the coming-soon page stands in. */}
        <PillButton href="/coming-soon/" variant="white" size="sm" className={styles.allBlogs}>
          All Blogs
        </PillButton>
      </div>
    </section>
  );
}
