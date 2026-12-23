"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BedDouble, Palmtree, Waves } from "lucide-react";

const offers = [
  { icon: BedDouble, title: "Acomodações confortáveis", text: "Casas modernas pensadas para descansar em absoluto conforto." },
  { icon: Waves, title: "Vista para a lagoa", text: "Acorde todos os dias com a serenidade das águas do Bilene." },
  { icon: Palmtree, title: "Jardim tropical privado", text: "Espaços verdes tranquilos para respirar, desligar e aproveitar." },
];

export function Offers() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="bg-warm py-20 md:py-32" aria-labelledby="offers-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="max-w-2xl">
          <p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Acomodações confortáveis</p>
          <h2 id="offers-title" className="mt-3 font-heading text-4xl text-ocean sm:text-5xl">O que oferecemos</h2>
          <p className="mt-5 text-lg leading-8 text-ocean/75">Casas pensadas para o descanso absoluto entre a brisa da lagoa e a serenidade da natureza costeira.</p>
        </motion.div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <motion.article key={offer.title} initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.1 }} className="rounded-2xl border border-ocean/10 bg-white p-7 shadow-sm">
                <span className="flex size-12 items-center justify-center rounded-full bg-sand text-tropical"><Icon className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-5 font-heading text-2xl text-ocean">{offer.title}</h3>
                <p className="mt-3 leading-7 text-ocean/70">{offer.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
