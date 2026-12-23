"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";
import { accommodations } from "@/data/accommodations";
import { formatMZN } from "@/lib/booking";

export function AccommodationsPreview() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="py-20 md:py-32" aria-labelledby="accommodations-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="flex max-w-3xl flex-col gap-4">
          <p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Encontre o seu refúgio</p>
          <h2 id="accommodations-title" className="font-heading text-4xl text-ocean sm:text-5xl">Acomodações feitas para desligar</h2>
          <p className="text-lg leading-8 text-ocean/75">Escolha a casa que combina com a sua viagem e deixe o Bilene cuidar do resto.</p>
        </motion.div>
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {accommodations.map((accommodation, index) => (
            <motion.article key={accommodation.slug} initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : index * 0.1 }} className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-ocean/10">
              <Link href={`/acomodacoes?casa=${accommodation.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-inset">
                <div className="relative aspect-[4/3] overflow-hidden"><Image src={accommodation.gallery[0]} alt={`${accommodation.name} no Bilene Hub`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /><div className="absolute inset-0 bg-gradient-to-t from-ocean/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" /></div>
                <div className="p-6"><h3 className="font-heading text-2xl text-ocean">{accommodation.name}</h3><span className="mt-3 inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-xs font-bold text-ocean"><Users className="size-3.5" aria-hidden="true" />Até {accommodation.maxGuests} hóspedes</span><p className="mt-4 min-h-20 leading-7 text-ocean/70">{accommodation.shortDescription}</p><p className="mt-4 text-sm font-bold text-ocean">Desde {formatMZN(accommodation.pricePerNightMZN)} / noite</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-tropical">Ver Detalhes &amp; Reservar <ArrowUpRight className="size-4" aria-hidden="true" /></span></div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
