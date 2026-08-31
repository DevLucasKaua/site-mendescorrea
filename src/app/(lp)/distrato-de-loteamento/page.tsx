import type { Metadata } from "next";
import { Footer } from "@/components/lp/Footer";
import { Header } from "@/components/lp/Header";
import { CasesList } from "@/components/lp/sections/CasesList";
import { DarkSplit } from "@/components/lp/sections/DarkSplit";
import { EditorialIntro } from "@/components/lp/sections/EditorialIntro";
import { Faq } from "@/components/lp/sections/Faq";
import { FinalCta } from "@/components/lp/sections/FinalCta";
import { Hero } from "@/components/lp/sections/Hero";
import { LawyerProfile } from "@/components/lp/sections/LawyerProfile";
import { Pillars } from "@/components/lp/sections/Pillars";
import { ProcessSteps } from "@/components/lp/sections/ProcessSteps";
import { ProofStrip } from "@/components/lp/sections/ProofStrip";
import { Stats } from "@/components/lp/sections/Stats";
import { WhatsAppFloat } from "@/components/lp/WhatsAppFloat";
import { lawyers, office } from "@/lib/site";
import {
  casesList,
  darkSplit,
  editorialIntro,
  faq,
  finalCta,
  footerContent,
  genericWhatsappHref,
  headerLinks,
  hero,
  lawyerProfile,
  pillars,
  processSteps,
  proofStrip,
  seo,
  stats,
} from "./content";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: { canonical: seo.canonical },
  openGraph: {
    title: seo.ogTitle,
    description: seo.ogDescription,
    url: seo.canonical,
    images: [{ url: seo.ogImage }],
  },
};

const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: office.nameShort,
  address: {
    "@type": "PostalAddress",
    streetAddress: office.address,
  },
  telephone: `+${lawyers.tiago.whatsapp}`,
  areaServed: "BR",
  url: seo.canonical,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function DistratoDeLoteamentoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Header whatsappHref={genericWhatsappHref} links={headerLinks} />

      <main>
        <Hero
          image={hero.image}
          imageAlt={hero.imageAlt}
          title={hero.title}
          subtitle={hero.subtitle}
          ctaLabel={hero.ctaLabel}
          ctaHref={hero.ctaHref}
        />

        <EditorialIntro
          id={editorialIntro.id}
          title={editorialIntro.title}
          text={editorialIntro.text}
          ctaLabel={editorialIntro.ctaLabel}
          ctaHref={editorialIntro.ctaHref}
          leftImage={editorialIntro.leftImage}
          rightImage={editorialIntro.rightImage}
        />

        <ProofStrip
          headline={proofStrip.headline}
          items={proofStrip.items}
          href={proofStrip.href}
        />

        <DarkSplit
          title={darkSplit.title}
          paragraphs={darkSplit.paragraphs}
          ctaLabel={darkSplit.ctaLabel}
          ctaHref={darkSplit.ctaHref}
          image={darkSplit.image}
        />

        <CasesList
          id={casesList.id}
          title={casesList.title}
          intro={casesList.intro}
          items={casesList.items}
          ctaLabel={casesList.ctaLabel}
          ctaHref={casesList.ctaHref}
        />

        <Stats items={stats.items} />

        <ProcessSteps
          id={processSteps.id}
          title={processSteps.title}
          intro={processSteps.intro}
          items={processSteps.items}
          ctaLabel={processSteps.ctaLabel}
          ctaHref={processSteps.ctaHref}
        />

        <LawyerProfile
          id={lawyerProfile.id}
          title={lawyerProfile.title}
          name={lawyerProfile.name}
          credentials={lawyerProfile.credentials}
          paragraphs={lawyerProfile.paragraphs}
          photo={lawyerProfile.photo}
          ctaLabel={lawyerProfile.ctaLabel}
          ctaHref={lawyerProfile.ctaHref}
        />

        <Pillars
          title={pillars.title}
          items={pillars.items}
          ctaLabel={pillars.ctaLabel}
          ctaHref={pillars.ctaHref}
        />

        <Faq id={faq.id} title={faq.title} items={faq.items} />

        <FinalCta
          title={finalCta.title}
          text={finalCta.text}
          ctaLabel={finalCta.ctaLabel}
          ctaHref={finalCta.ctaHref}
          image={finalCta.image}
        />
      </main>

      <Footer
        lawyerLine={footerContent.lawyerLine}
        phoneDisplay={footerContent.phoneDisplay}
        whatsappHref={footerContent.whatsappHref}
      />

      <WhatsAppFloat href={genericWhatsappHref} />
    </>
  );
}
