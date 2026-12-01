import styles from "@/styles/app/template.module.css";
import { asset } from "@/lib/asset";

/**
 * Remounts on every navigation: a frosted blur over the page (no colour)
 * with the full stacked Thandora logo, which clears away between pages. Pure CSS, so it never blocks first paint
 * waiting for JavaScript.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.curtain} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/brand/brand-logo-stacked.avif")} alt="" width={398} height={352} />
      </div>
      {children}
    </>
  );
}
