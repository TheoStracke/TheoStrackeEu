import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cases } from "@/app/components/sales/cases";
import { Closing } from "@/app/components/sales/closing";
import { ConversionDock } from "@/app/components/sales/conversion-dock";
import { SalesHero } from "@/app/components/sales/hero";
import { Pricing } from "@/app/components/sales/pricing";
import {
  About,
  Audience,
  Comparison,
  Faq,
  Guarantee,
  Problem,
  Process,
  ProofStrip,
  SectionCta,
  Solution,
  Testimonials,
} from "@/app/components/sales/sections";
import { packages, salesConfig, salesCopy, type SalesCopy } from "@/content/sites";
import { i18n, isValidLocale, ogLocale, type Locale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/sales/whatsapp";

export async function generateMetadata({ params }: PageProps<"/[lang]/sites">): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};
  const { meta } = salesCopy[lang];
  const url = `${SITE_URL}/${lang}/sites`;
  return {
    // absolute: o template "%s · Theo Stracke" do layout passaria dos 60 caracteres
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: `/${lang}/sites`,
      languages: {
        ...Object.fromEntries(i18n.locales.map((locale) => [locale, `/${locale}/sites`])),
        "x-default": `/${i18n.defaultLocale}/sites`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: "Theo Stracke",
      locale: ogLocale[lang],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

/** ProfessionalService + ofertas com preço (só as preenchidas) + FAQPage. */
function structuredData(lang: Locale, copy: SalesCopy) {
  const url = `${SITE_URL}/${lang}/sites`;
  const offers = packages
    .filter((pkg) => pkg.priceFrom !== null)
    .map((pkg) => ({
      "@type": "Offer",
      name: copy.pricing.packages[pkg.id].name,
      description: copy.pricing.packages[pkg.id].description,
      // "a partir de": preço mínimo, não preço fechado
      priceSpecification: { "@type": "PriceSpecification", minPrice: pkg.priceFrom, priceCurrency: "BRL" },
      url: `${url}#pacotes`,
    }));

  const service = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#service`,
    name: "Theo Stracke",
    description: copy.meta.description,
    url,
    image: `${SITE_URL}/images/theo.webp`,
    email: salesConfig.email,
    ...(salesConfig.whatsappNumber && { telephone: `+${salesConfig.whatsappNumber}` }),
    address: { "@type": "PostalAddress", addressLocality: "Palhoça", addressRegion: "SC", addressCountry: "BR" },
    areaServed: salesConfig.areaServed.map((area) => ({ "@type": area.type, name: area.name })),
    founder: { "@type": "Person", name: "Theo Stracke", url: SITE_URL },
    sameAs: [salesConfig.instagram.url, salesConfig.linkedin],
    knowsLanguage: ["pt-BR", "en", "es"],
    ...(offers.length > 0 && { makesOffer: offers }),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return [service, faq];
}

export default async function SitesPage({ params }: PageProps<"/[lang]/sites">) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();
  const copy = salesCopy[lang];

  return (
    <>
      {structuredData(lang, copy).map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          // "<" escapado: o texto do conteúdo não consegue fechar a tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
      ))}

      <main id="main">
        <SalesHero lang={lang} copy={copy} />
        <ProofStrip copy={copy} />
        <Problem copy={copy} />
        <Solution copy={copy} />
        <SectionCta lang={lang} copy={copy} location="solution" />
        <Cases lang={lang} copy={copy} />
        <Audience copy={copy} />
        <Pricing lang={lang} copy={copy} />
        <Comparison copy={copy} />
        <SectionCta lang={lang} copy={copy} location="comparison" />
        <Process copy={copy} />
        <Guarantee copy={copy} />
        <SectionCta lang={lang} copy={copy} location="guarantee" />
        <Testimonials copy={copy} />
        <About lang={lang} copy={copy} />
        <Faq copy={copy} />
        <Closing lang={lang} copy={copy} />
      </main>

      <ConversionDock labels={copy.dock} whatsappHref={buildWhatsAppLink({ context: "dock", lang })} />
    </>
  );
}
