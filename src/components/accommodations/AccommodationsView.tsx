"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import { accommodations, getAccommodationBySlug } from "@/data/accommodations";
import { BookingWidget } from "@/components/accommodations/BookingWidget";
import { HouseDetails } from "@/components/accommodations/HouseDetails";
import { HouseGallery } from "@/components/accommodations/HouseGallery";
import { cn } from "@/lib/utils";

const defaultSlug = "casa-lagoa-vista";

export function AccommodationsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("casa");
  const activeAccommodation = requestedSlug ? getAccommodationBySlug(requestedSlug) : undefined;
  const activeSlug = activeAccommodation?.slug ?? defaultSlug;
  const accommodation = activeAccommodation ?? accommodations[0];
  const reducedMotion = useReducedMotion();

  const selectHouse = (slug: string) => {
    if (slug === activeSlug) return;
    router.replace(`/acomodacoes?casa=${slug}`, { scroll: false });
  };

  return <div className="bg-warm pt-28 pb-20 md:pt-36 md:pb-32"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="max-w-3xl"><p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Praia do Bilene</p><h1 className="mt-3 font-heading text-4xl text-ocean sm:text-5xl">Encontre o seu refúgio</h1><p className="mt-5 text-lg leading-8 text-ocean/75">Escolha uma casa, explore cada detalhe e envie-nos o seu pedido de reserva.</p></div><div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Selecionar acomodação">{accommodations.map((house) => <button key={house.slug} type="button" role="tab" aria-selected={house.slug === activeSlug} onClick={() => selectHouse(house.slug)} className={cn("shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise", house.slug === activeSlug ? "bg-ocean text-white" : "bg-white text-ocean hover:bg-sand ring-1 ring-ocean/10")}>{house.name}</button>)}</div><AnimatePresence mode="wait" initial={false}><motion.div key={activeSlug} initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }} transition={{ duration: reducedMotion ? 0 : 0.25 }} className="mt-8"><HouseGallery accommodation={accommodation} /><div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start"><HouseDetails accommodation={accommodation} /><BookingWidget accommodation={accommodation} /></div></motion.div></AnimatePresence></div></div>;
}
