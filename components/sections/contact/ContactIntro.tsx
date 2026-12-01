import { Reveal } from "@/components/ui/Reveal";
import styles from "@/styles/sections/contact/ContactIntro.module.css";

/** Left column of the Contact frame: eyebrow and headline. */
export function ContactIntro() {
  return (
    <div className={styles.intro}>
      <Reveal className={styles.head}>
        <p className={styles.eyebrow}>Contact US</p>
        <h1 className={styles.lead}>
          Have something great in mind? <b>We&apos;d</b> <span className={styles.medium}>love to hear about it.</span>
        </h1>
      </Reveal>
    </div>
  );
}
