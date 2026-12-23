import type { Metadata } from "next";
import { Suspense } from "react";
import { AccommodationsView } from "@/components/accommodations/AccommodationsView";
import { accommodations } from "@/data/accommodations";

export async function generateMetadata(): Promise<Metadata> {
  const firstAccommodation = accommodations[0];
  return {
    title: "Acomodações | Bilene Hub",
    description: "Descubra as casas do Bilene Hub: conforto, privacidade e vistas para a lagoa na Praia do Bilene.",
    openGraph: {
      title: "Acomodações no Bilene Hub",
      description: "Escolha o seu refúgio na Praia do Bilene.",
      images: [{ url: firstAccommodation.gallery[0], alt: firstAccommodation.name }],
    },
  };
}

export default function AccommodationsPage() {
  return <Suspense fallback={<div className="min-h-screen bg-warm" aria-label="A carregar acomodações" />}><AccommodationsView /></Suspense>;
}
