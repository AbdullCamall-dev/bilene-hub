import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivitiesView } from "@/components/activities/ActivitiesView";
import { activities } from "@/data/activities";
import { siteConfig } from "@/config/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const featuredActivity = activities[0];
  return { title: "Experiências | Bilene Hub", description: "Explore aventuras na lagoa, dunas douradas e momentos ao pôr do sol na Praia do Bilene.", openGraph: { title: "Experiências no Bilene Hub", description: "Aventuras e momentos inesquecíveis na Praia do Bilene.", images: [{ url: featuredActivity.image, alt: featuredActivity.title }] } };
}

export default function ActivitiesPage() {
  const itemList = { "@context": "https://schema.org", "@type": "ItemList", name: `Experiências do ${siteConfig.name}`, itemListElement: activities.map((activity, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "TouristAttraction", name: activity.title, description: activity.description, image: new URL(activity.image, siteUrl).toString() } })) };
  const jsonLd = JSON.stringify(itemList).replace(/</g, "\\u003c");
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} /><Suspense fallback={<div className="min-h-screen bg-warm" aria-label="A carregar experiências" />}><ActivitiesView /></Suspense></>;
}
