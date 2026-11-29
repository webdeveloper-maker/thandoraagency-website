import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { ContactIntro } from "@/components/sections/contact/ContactIntro";
import { EnquiryForm } from "@/components/sections/contact/EnquiryForm";
import styles from "@/styles/pages/contact.module.css";
import { asset } from "@/lib/asset";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  path: "/contact/",
  description:
    "Have something great in mind? Tell Thandora about your business goals and get a reply within 24 hours. Digital marketing, branding and content enquiries from Chennai and beyond.",
  keywords: ["contact Thandora", "hire a digital marketing agency", "marketing agency enquiry", "branding agency contact"],
});

export default function ContactPage() {
  return (
    <>
      <section className={styles.top} aria-label="Enquiry">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.symbol} src={asset("/images/contact/contact-carved-symbol.svg")} alt="" width={858} height={813} aria-hidden />
        <div className={styles.intro}>
          <ContactIntro />
        </div>
        <div className={styles.form}>
          <EnquiryForm />
        </div>
      </section>
      <ContactInfo />
    </>
  );
}
