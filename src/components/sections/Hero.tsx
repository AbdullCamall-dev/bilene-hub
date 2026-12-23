"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const transition = (delay: number) =>
    shouldReduceMotion ? { duration: 0 } : { duration: 0.65, delay, ease: "easeOut" as const };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden" aria-labelledby="hero-title">
      <Image
        src="/images/hero/bilene-lagoon-sunset.jpg"
        alt="Lagoa do Bilene ao pôr do sol, com dunas e embarcações"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean/85 via-ocean/50 to-ocean/80" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-16 pt-36 text-center sm:px-8">
        <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={transition(0)} className="rounded-full bg-sand px-4 py-2 text-xs font-bold tracking-[0.18em] text-ocean uppercase">
          Praia do Bilene • Moçambique
        </motion.p>
        <motion.h1 id="hero-title" variants={fadeUp} initial="hidden" animate="visible" transition={transition(0.12)} className="mt-6 max-w-4xl font-heading text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Reserve já o seu pedaço de paraíso!
        </motion.h1>
        <motion.p variants={fadeUp} initial="hidden" animate="visible" transition={transition(0.24)} className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
          Um refúgio de paz e sossego, com acomodações modernas, vista panorâmica para a lagoa e aventura sem fim.
        </motion.p>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={transition(0.36)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/acomodacoes" className="inline-flex items-center justify-center gap-2 rounded-full bg-turquoise px-6 py-3.5 text-sm font-bold text-ocean transition-colors hover:bg-turquoise-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 focus-visible:ring-offset-ocean">
            Explorar Acomodações <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/#contacto" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/90 bg-ocean/20 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 focus-visible:ring-offset-ocean">
            <MessageCircle className="size-4" aria-hidden="true" /> Falar Connosco
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
