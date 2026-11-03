import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutIntro from "@/components/home/AboutIntro";
import Credentials from "@/components/home/Credentials";
import Process from "@/components/home/Process";
import Office from "@/components/home/Office";
import AreasGrid from "@/components/home/AreasGrid";
import Team from "@/components/home/Team";
import Statement from "@/components/home/Statement";
import Marquee from "@/components/Marquee";
import ContactCta from "@/components/home/ContactCta";
import { home } from "@/lib/content";
import { isExternal, lawyers, office, practiceAreas } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: office.nameFull,
    alternateName: office.nameShort,
    url: office.site,
    email: office.email,
    telephone: `+${lawyers.tiago.whatsapp}`,
    foundingDate: `${office.foundedYear}-03`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Armando Ítalo Setti, 520, 4º andar, sala 41",
      addressLocality: "São Bernardo do Campo",
      addressRegion: "SP",
      postalCode: "09760-281",
      addressCountry: "BR",
    },
    areaServed: "BR",
    sameAs: [office.instagramUrl],
    makesOffer: practiceAreas.map((a) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: a.title,
        ...(isExternal(a.url) ? {} : { url: a.url }),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <AboutIntro />
      <Credentials />
      <Process />
      <Office />
      <AreasGrid />
      <Team />
      <Statement />
      <Marquee items={home.marquee} />
      <ContactCta />
    </>
  );
}
