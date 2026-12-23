"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { void error; }, [error]);
  return <section className="flex min-h-[70vh] items-center bg-warm px-5 py-28 sm:px-8"><div className="mx-auto max-w-lg text-center"><AlertTriangle className="mx-auto size-12 text-tropical" aria-hidden="true" /><h1 className="mt-6 font-heading text-4xl text-ocean">Algo não correu como esperado</h1><p className="mt-4 leading-7 text-ocean/75">Por favor, tente novamente. Se o problema persistir, contacte-nos.</p><Button type="button" onClick={reset} className="mt-7 rounded-full bg-ocean px-6 text-white hover:bg-ocean/90">Tentar novamente</Button></div></section>;
}
