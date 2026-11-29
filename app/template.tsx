import styles from "@/styles/app/template.module.css";
import { asset } from "@/lib/asset";

/**
 * Remounts on every navigation: a clear frosted-glass screen (blur only, no
 * colour) with the Thandora logo icon, which clears away between pages. Pure CSS, so it never blocks first paint
 * waiting for JavaScript.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className={styles.curtain} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/brand/logo-mark-white.avif")} alt="" width={141} height={131} />
      </div>
      {children}
    </>
  );
}
