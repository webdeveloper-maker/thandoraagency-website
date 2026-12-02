import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/layout/CtaBand";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Believe } from "@/components/sections/about/Believe";
import { Team } from "@/components/sections/about/Team";
import { BrandClose } from "@/components/sections/shared/BrandClose";
import { GradientBanner } from "@/components/sections/shared/GradientBanner";
import { WhoWeAre } from "@/components/sections/shared/WhoWeAre";

export const metadata: Metadata = pageMetadata({
  title: "About",
  path: "/about/",
  description:
    "Meet Thandora, a Chennai brand-building and digital marketing agency where tradition, legacy and modern technology come together to build brands people remember.",
  keywords: ["about Thandora", "brand strategy agency", "marketing agency Chennai", "creative digital agency"],
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <GradientBanner
        title={
          <>
            building <span data-hl>brands</span> that people actually notice
          </>
        }
        body="We help businesses stand out in the digital world through strategic marketing, creative solutions and powerful digital experiences."
        bodyWidth={646}
        button={{ label: "Explore Services", href: "/services/", rounded: true }}
      />
      <WhoWeAre variant="about" />
      <Believe />
      <Team />
      <BrandClose variant="about" />
      <CtaBand />
    </>
  );
}
