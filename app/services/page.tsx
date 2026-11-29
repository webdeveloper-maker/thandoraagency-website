import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/layout/CtaBand";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesInAction } from "@/components/sections/services/ServicesInAction";
import { ServicesShowcase } from "@/components/sections/services/ServicesShowcase";
import { ServicesStatement } from "@/components/sections/services/ServicesStatement";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  path: "/services/",
  description:
    "Digital marketing, creative branding and content services from Thandora, Chennai: SEO, social media marketing, search engine marketing, logo and brand identity design, graphic design, website content and copywriting.",
  keywords: [
    "digital marketing services",
    "search engine optimization",
    "social media optimization",
    "search engine marketing",
    "logo design",
    "brand identity design",
    "graphic design",
    "content writing services",
    "SEO content writing",
    "marketing copywriting",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesStatement />
      <ServicesShowcase />
      <ServicesInAction />
      <CtaBand />
    </>
  );
}
