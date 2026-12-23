import type { Metadata } from "next";

import { AccommodationsPreview } from "@/components/sections/AccommodationsPreview";
import { ActivitiesPreview } from "@/components/sections/ActivitiesPreview";
import { Contact } from "@/components/sections/Contact";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Hero } from "@/components/sections/Hero";
import { Offers } from "@/components/sections/Offers";
import { siteConfig } from "@/config/site";
import { accommodations } from "@/data/accommodations";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Bilene Hub | Refúgio de Paz e Sossego",
  description: "Acomodações, experiências e escapadinhas inesquecíveis na Praia do Bilene, Gaza, Moçambique.",
  openGraph: {
    title: "Bilene Hub — Refúgio de Paz e Sossego",
    description: "Descubra o seu pedaço de paraíso na Praia do Bilene.",
    images: [{ url: "/images/hero/bilene-lagoon-sunset.jpg", alt: "Lagoa do Bilene ao pôr do sol" }],
  },
};

export default function Home() {
  const lodgingBusiness = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteConfig.name,
    description: "Acomodações e experiências na Praia do Bilene, Moçambique.",
    address: { "@type": "PostalAddress", addressLocality: "Praia do Bilene", addressRegion: "Gaza", addressCountry: "MZ" },
    telephone: siteConfig.phones,
    sameAs: [siteConfig.instagramUrl],
    makesOffer: accommodations.map((accommodation) => ({ "@type": "Offer", name: accommodation.name, price: accommodation.pricePerNightMZN, priceCurrency: "MZN", url: new URL(`/acomodacoes?casa=${accommodation.slug}`, siteUrl).toString() })),
  };
  const jsonLd = JSON.stringify(lodgingBusiness).replace(/</g, "\\u003c");
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} /><Hero /><Offers /><AccommodationsPreview /><ActivitiesPreview /><CtaBanner /><Contact /></>;
}
