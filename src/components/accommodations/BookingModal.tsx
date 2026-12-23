"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import type { Accommodation } from "@/data/accommodations";
import { siteConfig } from "@/config/site";
import { buildAccommodationWhatsAppUrl, formatDatePT, formatMZN } from "@/lib/booking";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export type BookingSummary = { checkIn: string; checkOut: string; nights: number; guests: number; totalMZN: number };

type BookingModalProps = { accommodation: Accommodation; summary: BookingSummary; open: boolean; onOpenChange: (open: boolean) => void };

export function BookingModal({ accommodation, summary, open, onOpenChange }: BookingModalProps) {
  const [guestName, setGuestName] = useState("");
  const [notes, setNotes] = useState("");
  const whatsappUrl = buildAccommodationWhatsAppUrl({ houseName: accommodation.name, checkIn: summary.checkIn, checkOut: summary.checkOut, nights: summary.nights, guests: summary.guests, totalMZN: summary.totalMZN, guestName: guestName.trim() || undefined, notes: notes.trim() || undefined });
  const phoneUrl = `tel:${siteConfig.phones[0].replace(/\s/g, "")}`;

  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="max-h-[90vh] overflow-y-auto bg-warm p-6 sm:max-w-xl"><DialogHeader><p className="text-xs font-bold tracking-[0.16em] text-tropical uppercase">Pedido de reserva</p><DialogTitle className="font-heading text-2xl text-ocean">Confirmar estadia</DialogTitle><DialogDescription>Reveja os detalhes antes de enviar o pedido via WhatsApp.</DialogDescription></DialogHeader><div className="rounded-xl bg-sand p-4 text-sm text-ocean"><p className="font-bold">{accommodation.name}</p><p className="mt-2">{formatDatePT(summary.checkIn)} — {formatDatePT(summary.checkOut)}</p><p className="mt-1">{summary.nights} noites · {summary.guests} hóspedes</p><div className="mt-3 flex items-end justify-between border-t border-ocean/10 pt-3"><span>{formatMZN(accommodation.pricePerNightMZN)} / noite</span><strong className="font-heading text-xl">{formatMZN(summary.totalMZN)}</strong></div></div><div className="grid gap-4"><div><label htmlFor="booking-guest-name" className="mb-2 block text-sm font-bold text-ocean">Nome do hóspede <span className="font-normal text-ocean/60">(opcional)</span></label><Input id="booking-guest-name" value={guestName} onChange={(event) => setGuestName(event.target.value)} className="h-10 border-ocean/20 bg-white" /></div><div><label htmlFor="booking-notes" className="mb-2 block text-sm font-bold text-ocean">Notas <span className="font-normal text-ocean/60">(opcional)</span></label><Textarea id="booking-notes" value={notes} onChange={(event) => setNotes(event.target.value)} className="border-ocean/20 bg-white" placeholder="Pedidos especiais, hora de chegada ou outras questões." /></div></div><DialogFooter className="-mx-6 -mb-6 bg-white/70"><DialogClose render={<Button variant="outline" className="border-ocean/20 text-ocean" />}>Voltar / Editar</DialogClose><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-turquoise px-4 text-sm font-bold text-ocean transition-colors hover:bg-turquoise-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><MessageCircle className="size-4" aria-hidden="true" />Confirmar via WhatsApp</a><a href={phoneUrl} className="inline-flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold text-ocean hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><Phone className="size-4" aria-hidden="true" />Ligar</a></DialogFooter></DialogContent></Dialog>;
}
