"use client";

import { FormEvent } from "react";
import { AtSign, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createWhatsAppLink, siteConfig } from "@/config/site";

const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const greeting = name ? `Olá! Sou ${name}.` : "Olá!";
    window.open(createWhatsAppLink(`${greeting} ${message || "Gostaria de saber mais sobre o Bilene Hub."}`), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contacto" className="bg-warm py-20 md:py-32" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div><p className="text-sm font-bold tracking-[0.18em] text-tropical uppercase">Estamos por perto</p><h2 id="contact-title" className="mt-3 font-heading text-4xl text-ocean sm:text-5xl">Contacte-nos</h2><p className="mt-5 max-w-lg text-lg leading-8 text-ocean/75">Diga-nos como imagina a sua viagem. Estamos prontos para ajudar a planear cada detalhe.</p>
          <div className="mt-9 space-y-5 text-ocean/80">
            <div className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-tropical" aria-hidden="true" /><div>{siteConfig.phones.map((phone) => <a key={phone} href={telLink(phone)} className="block w-fit rounded-sm leading-7 hover:text-tropical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">{phone}</a>)}<a href={createWhatsAppLink("Olá! Gostaria de falar sobre uma reserva no Bilene Hub.")} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-tropical hover:text-ocean focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><MessageCircle className="size-4" aria-hidden="true" />Falar no WhatsApp</a></div></div>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-3 rounded-sm hover:text-tropical focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><AtSign className="size-5 text-tropical" aria-hidden="true" />{siteConfig.instagram}</a>
            <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-tropical" aria-hidden="true" />{siteConfig.location}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-ocean/10 sm:p-8"><h3 className="font-heading text-2xl text-ocean">Envie-nos uma mensagem</h3><p className="mt-2 text-sm leading-6 text-ocean/70">Abriremos o WhatsApp com a sua mensagem pronta a enviar.</p><div className="mt-6 space-y-5"><div><label htmlFor="contact-name" className="mb-2 block text-sm font-bold text-ocean">Nome</label><Input id="contact-name" name="name" required placeholder="O seu nome" className="h-11 border-ocean/20 bg-warm" /></div><div><label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-ocean">Como podemos ajudar?</label><Textarea id="contact-message" name="message" required rows={5} placeholder="Conte-nos as datas, número de hóspedes ou a experiência que procura." className="border-ocean/20 bg-warm" /></div><Button type="submit" className="h-11 w-full rounded-full bg-ocean text-white hover:bg-ocean/90"><MessageCircle aria-hidden="true" />Enviar via WhatsApp</Button></div></form>
      </div>
    </section>
  );
}
