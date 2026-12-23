import Link from "next/link";
import { AtSign, MapPin, MessageCircle, Phone } from "lucide-react";

import { createWhatsAppLink, siteConfig } from "@/config/site";

const quickLinks = [
  { href: "/", label: "Início" },
  { href: "/acomodacoes", label: "Acomodações" },
  { href: "/actividades", label: "Experiências" },
  { href: "/#contacto", label: "Contacto" },
];

function telLink(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function Footer() {
  return (
    <footer id="contacto" className="border-t border-white/10 bg-ocean text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">
              <span className="flex size-10 items-center justify-center rounded-full bg-white font-heading text-base font-bold text-ocean">BH</span>
              <span className="font-heading text-xl font-semibold tracking-[0.12em]">BILENE HUB</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/80">{siteConfig.name} na {siteConfig.location}.</p>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-turquoise-light uppercase">Links rápidos</h2>
            <nav aria-label="Links do rodapé" className="mt-4 flex flex-col items-start gap-2">
              {quickLinks.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-sm text-sm text-white/85 transition-colors hover:text-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-turquoise-light uppercase">Contactos</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/85">
              {siteConfig.phones.map((phone) => (
                <div key={phone} className="flex items-center gap-2">
                  <Phone className="size-4 text-turquoise" aria-hidden="true" />
                  <a href={telLink(phone)} className="rounded-sm hover:text-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">{phone}</a>
                  <a href={createWhatsAppLink(`Olá! Gostaria de falar sobre uma reserva no Bilene Hub.`)} aria-label={`Enviar mensagem WhatsApp para ${phone}`} className="rounded-sm text-turquoise transition-colors hover:text-turquoise-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">
                    <MessageCircle className="size-4" aria-hidden="true" />
                  </a>
                </div>
              ))}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="flex w-fit items-center gap-2 rounded-sm hover:text-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise">
                <AtSign className="size-4 text-turquoise" aria-hidden="true" /> {siteConfig.instagram}
              </a>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-turquoise" aria-hidden="true" />{siteConfig.location}</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-white/70">© {siteConfig.copyrightYear} {siteConfig.name}. Todos os direitos reservados.</div>
      </div>
    </footer>
  );
}
