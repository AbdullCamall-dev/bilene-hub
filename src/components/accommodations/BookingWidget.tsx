"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Users } from "lucide-react";
import type { Accommodation } from "@/data/accommodations";
import { calculateNights, formatMZN } from "@/lib/booking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookingModal } from "@/components/accommodations/BookingModal";

function todayValue() { const date = new Date(); const offset = date.getTimezoneOffset(); return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10); }

export function BookingWidget({ accommodation }: { accommodation: Accommodation }) {
  const today = todayValue();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);
  const total = useMemo(() => nights * accommodation.pricePerNightMZN, [accommodation.pricePerNightMZN, nights]);
  const checkInInPast = Boolean(checkIn && checkIn < today);
  const invalidCheckout = Boolean(checkIn && checkOut && nights === 0);
  const invalidGuests = guests < 1 || guests > accommodation.maxGuests;
  const hasErrors = !checkIn || !checkOut || checkInInPast || invalidCheckout || invalidGuests;
  const errorMessage = checkInInPast ? "A data de check-in não pode ser no passado." : invalidCheckout ? "O check-out deve ser posterior ao check-in." : invalidGuests ? `Escolha entre 1 e ${accommodation.maxGuests} hóspedes.` : "";

  return <aside className="rounded-2xl bg-white p-6 shadow-lg ring-1 ring-ocean/10 lg:sticky lg:top-28"><h2 className="font-heading text-2xl text-ocean">Reserve a sua estadia</h2><p className="mt-2 text-sm text-ocean/70">A partir de {formatMZN(accommodation.pricePerNightMZN)} por noite</p><div className="mt-6 grid gap-4"><div><label htmlFor="check-in" className="mb-2 block text-sm font-bold text-ocean">Check-in</label><Input id="check-in" type="date" min={today} value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className="h-11 border-ocean/20" /></div><div><label htmlFor="check-out" className="mb-2 block text-sm font-bold text-ocean">Check-out</label><Input id="check-out" type="date" min={checkIn || today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="h-11 border-ocean/20" /></div><div><label htmlFor="guests" className="mb-2 block text-sm font-bold text-ocean">Hóspedes</label><div className="relative"><Users className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-tropical" aria-hidden="true" /><Input id="guests" type="number" min={1} max={accommodation.maxGuests} value={guests} onChange={(event) => setGuests(Number(event.target.value))} className="h-11 border-ocean/20 pl-9" /></div></div></div><p className="mt-4 min-h-5 text-sm text-destructive" aria-live="polite">{errorMessage}</p><div className="mt-4 rounded-xl bg-sand p-4" aria-live="polite"><div className="flex items-center justify-between text-sm text-ocean/75"><span>{nights} {nights === 1 ? "noite" : "noites"} × {formatMZN(accommodation.pricePerNightMZN)}</span><span>{formatMZN(total)}</span></div><div className="mt-3 flex items-center justify-between border-t border-ocean/10 pt-3 text-ocean"><span className="font-bold">Total estimado</span><strong className="font-heading text-2xl">{formatMZN(total)}</strong></div></div><Button type="button" disabled={hasErrors} onClick={() => setModalOpen(true)} className="mt-5 h-11 w-full rounded-full bg-ocean text-white hover:bg-ocean/90"><CalendarDays aria-hidden="true" />Reservar Agora</Button><BookingModal accommodation={accommodation} summary={{ checkIn, checkOut, nights, guests, totalMZN: total }} open={modalOpen} onOpenChange={setModalOpen} /></aside>;
}
