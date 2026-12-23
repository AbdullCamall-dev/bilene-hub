"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { createWhatsAppLink } from "@/config/site";

export function CtaBanner() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean via-ocean to-turquoise px-6 py-14 text-center text-white shadow-xl sm:px-12 md:py-20">
          <div className="absolute -right-16 -top-20 size-72 rounded-full border-[28px] border-white/10" aria-hidden="true" /><div className="absolute -bottom-32 -left-16 size-72 rounded-full border-[28px] border-white/10" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl"><h2 className="font-heading text-4xl sm:text-5xl">Planeie a sua Escapadinha Perfeita!</h2><p className="mt-5 text-lg text-white/90">Estamos à sua espera para umas férias inesquecíveis.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><a href={createWhatsAppLink("Olá! Gostaria de reservar uma estadia no Bilene Hub.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-sand px-6 py-3.5 text-sm font-bold text-ocean transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ocean"><MessageCircle className="size-4" aria-hidden="true" />Reservar via WhatsApp</a><Link href="/acomodacoes" className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Ver Acomodações</Link></div></div>
        </motion.div>
      </div>
    </section>
  );
}
