"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { ActivityCategory } from "@/data/activities";
import { ActivitiesGrid } from "@/components/activities/ActivitiesGrid";
import { cn } from "@/lib/utils";

const filters: { label: string; value: ActivityCategory }[] = [
  { label: "Todas", value: "todas" },
  { label: "Aquáticas", value: "aquaticas" },
  { label: "Dunas & Terra", value: "dunas-terra" },
  { label: "Pôr do Sol & Lazer", value: "por-do-sol-lazer" },
];

function isCategory(value: string | null): value is ActivityCategory {
  return value !== null && filters.some((filter) => filter.value === value);
}

export function ActivitiesView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("categoria");
  const activeCategory: ActivityCategory = isCategory(requestedCategory) ? requestedCategory : "todas";
  const setCategory = (category: ActivityCategory) => { if (category !== activeCategory) router.replace(`/actividades?categoria=${category}`, { scroll: false }); };

  return <div className="min-h-screen bg-warm pt-28 pb-20 md:pt-36 md:pb-32"><div className="mx-auto max-w-7xl px-5 sm:px-8"><header className="max-w-3xl"><p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Experiências na Praia do Bilene</p><h1 className="mt-3 font-heading text-4xl text-ocean sm:text-5xl">Experiências no Bilene</h1><p className="mt-5 text-lg leading-8 text-ocean/75">Explore as águas cristalinas da lagoa, os trilhos pelas dunas douradas e os momentos serenos ao pôr do sol em Moçambique.</p></header><div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filtrar experiências">{filters.map((filter) => <button key={filter.value} type="button" role="tab" aria-selected={activeCategory === filter.value} onClick={() => setCategory(filter.value)} className={cn("shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise", activeCategory === filter.value ? "bg-ocean text-white" : "bg-white text-ocean ring-1 ring-ocean/10 hover:bg-sand")}>{filter.label}</button>)}</div><div className="mt-10"><ActivitiesGrid activeCategory={activeCategory} onReset={() => setCategory("todas")} /></div></div></div>;
}
