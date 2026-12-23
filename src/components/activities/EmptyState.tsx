"use client";

import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ onReset }: { onReset: () => void }) {
  return <div className="rounded-2xl border border-dashed border-ocean/20 bg-white px-6 py-16 text-center"><Compass className="mx-auto size-10 text-tropical" aria-hidden="true" /><h2 className="mt-4 font-heading text-2xl text-ocean">Ainda não há experiências nesta categoria</h2><p className="mx-auto mt-3 max-w-md leading-7 text-ocean/70">Explore todas as experiências para encontrar a aventura perfeita para a sua escapadinha.</p><Button type="button" onClick={onReset} className="mt-6 rounded-full bg-ocean text-white hover:bg-ocean/90">Ver Todas as Experiências</Button></div>;
}
