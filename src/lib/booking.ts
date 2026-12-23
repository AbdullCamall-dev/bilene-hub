import type { Activity } from "@/data/activities";
import { createWhatsAppLink } from "@/config/site";

const MILLISECONDS_PER_DAY = 1000 * 60 * 60 * 24;

function toValidDate(value: string | Date): Date | null {
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function calculateNights(checkIn: string | Date, checkOut: string | Date): number {
  const start = toValidDate(checkIn);
  const end = toValidDate(checkOut);

  if (!start || !end) return 0;

  const startAtMidnight = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
  const endAtMidnight = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
  const nights = Math.round((endAtMidnight - startAtMidnight) / MILLISECONDS_PER_DAY);

  return nights > 0 ? nights : 0;
}

export function formatMZN(value: number): string {
  return new Intl.NumberFormat("pt-MZ", {
    style: "currency",
    currency: "MZN",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDatePT(value: string | Date): string {
  const date = toValidDate(value);
  if (!date) return "Data inválida";

  return new Intl.DateTimeFormat("pt-MZ", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .replace(/\./g, "");
}

type AccommodationWhatsAppDetails = {
  houseName: string;
  checkIn: string | Date;
  checkOut: string | Date;
  nights: number;
  guests: number;
  totalMZN: number;
  guestName?: string;
  notes?: string;
};

export function buildAccommodationWhatsAppUrl({
  houseName,
  checkIn,
  checkOut,
  nights,
  guests,
  totalMZN,
  guestName,
  notes,
}: AccommodationWhatsAppDetails): string {
  const message = [
    "Olá! Gostaria de solicitar uma reserva no Bilene Hub.",
    "",
    `Acomodação: ${houseName}`,
    `Check-in: ${formatDatePT(checkIn)}`,
    `Check-out: ${formatDatePT(checkOut)}`,
    `Noites: ${nights}`,
    `Hóspedes: ${guests}`,
    `Total estimado: ${formatMZN(totalMZN)}`,
    ...(guestName ? [`Nome: ${guestName}`] : []),
    ...(notes ? [`Notas: ${notes}`] : []),
  ].join("\n");

  return createWhatsAppLink(message);
}

export function buildActivityWhatsAppUrl(activity: Activity): string {
  const message = activity.whatsappMessage.trim() || `Olá! Gostaria de saber mais sobre ${activity.title} (${activity.duration}).`;
  return createWhatsAppLink(message);
}
