"use client";

import Image from "next/image";
import { Clock, MessageCircle, Tag } from "lucide-react";
import type { Activity, ActivityCategoryValue } from "@/data/activities";
import { buildActivityWhatsAppUrl, formatMZN } from "@/lib/booking";

const categoryLabels: Record<ActivityCategoryValue, string> = {
  aquaticas: "Aquáticas",
  "dunas-terra": "Dunas & Terra",
  "por-do-sol-lazer": "Pôr do Sol & Lazer",
};

const categoryStyles: Record<ActivityCategoryValue, string> = {
  aquaticas: "bg-turquoise/20 text-ocean",
  "dunas-terra": "bg-tropical/15 text-tropical",
  "por-do-sol-lazer": "bg-ocean/10 text-ocean",
};

export function ActivityCard({ activity }: { activity: Activity }) {
  const price = activity.estimatedPriceMZN === null ? "Sob consulta" : formatMZN(activity.estimatedPriceMZN);
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ocean/10"><div className="relative aspect-[4/3] overflow-hidden"><Image src={activity.image} alt={`${activity.title} na Praia do Bilene`} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /><div className="absolute inset-0 bg-gradient-to-t from-ocean/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" /></div><div className="flex flex-1 flex-col p-6"><span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${categoryStyles[activity.category]}`}>{categoryLabels[activity.category]}</span><h2 className="mt-4 font-heading text-2xl text-ocean">{activity.title}</h2><p className="mt-3 flex-1 leading-7 text-ocean/70">{activity.description}</p><div className="mt-5 flex items-center justify-between gap-3 border-t border-ocean/10 pt-4 text-sm text-ocean"><span className="inline-flex items-center gap-1.5"><Clock className="size-4 text-tropical" aria-hidden="true" />{activity.duration}</span><span className="inline-flex items-center gap-1.5 font-bold"><Tag className="size-4 text-tropical" aria-hidden="true" />{price}</span></div><a href={buildActivityWhatsAppUrl(activity)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-ocean px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-ocean/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"><MessageCircle className="size-4" aria-hidden="true" />Agendar via WhatsApp</a></div></article>;
}
