"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bike, ShipWheel, Waves, type LucideIcon } from "lucide-react";
import { activities } from "@/data/activities";
import { formatMZN } from "@/lib/booking";

const activityIcons: Record<string, LucideIcon> = {
  "jet-ski": Waves,
  "barco-natureza": ShipWheel,
  "motas-nas-dunas": Bike,
};

export function ActivitiesPreview() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="bg-sand py-20 md:py-32" aria-labelledby="activities-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl"><p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Aventura à sua medida</p><h2 id="activities-title" className="mt-3 font-heading text-4xl text-ocean sm:text-5xl">Experiências para recordar</h2><p className="mt-5 text-lg leading-8 text-ocean/75">Da lagoa às dunas, descubra o lado mais vibrante da Praia do Bilene.</p></div>
          <Link href="/actividades" className="inline-flex w-fit items-center gap-2 rounded-full border border-ocean/20 bg-warm px-5 py-3 text-sm font-bold text-ocean transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">Explorar Todas as Experiências <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </motion.div>
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {activities.slice(0, 3).map((activity, index) => {
            const Icon = activityIcons[activity.slug] ?? Waves;
            return <motion.article key={activity.slug} initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.1 }} className="group overflow-hidden rounded-2xl bg-warm shadow-sm ring-1 ring-ocean/10"><Link href={`/actividades?categoria=${activity.category}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-inset"><div className="relative aspect-[4/3] overflow-hidden"><Image src={activity.image} alt={`${activity.title} na Praia do Bilene`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /></div><div className="p-6"><Icon className="size-6 text-tropical" aria-hidden="true" /><h3 className="mt-4 font-heading text-2xl text-ocean">{activity.title}</h3><p className="mt-3 leading-7 text-ocean/70">{activity.description}</p><p className="mt-4 text-sm font-bold text-ocean">{activity.estimatedPriceMZN === null ? "Preço sob consulta" : `${formatMZN(activity.estimatedPriceMZN)} • ${activity.duration}`}</p></div></Link></motion.article>;
          })}
        </div>
      </div>
    </section>
  );
}
