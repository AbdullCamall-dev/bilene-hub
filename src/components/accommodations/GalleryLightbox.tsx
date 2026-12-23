"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";

type GalleryLightboxProps = {
  houseName: string;
  images: string[];
  index: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onIndexChange: (index: number) => void;
};

export function GalleryLightbox({ houseName, images, index, open, onOpenChange, onIndexChange }: GalleryLightboxProps) {
  const total = images.length;
  const previous = useCallback(() => onIndexChange((index - 1 + total) % total), [index, onIndexChange, total]);
  const next = useCallback(() => onIndexChange((index + 1) % total), [index, onIndexChange, total]);

  useEffect(() => {
    if (!open || total < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, open, previous, total]);

  if (total === 0) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="fixed inset-3 grid h-auto max-w-none translate-x-0 translate-y-0 gap-0 overflow-hidden rounded-2xl border border-white/10 bg-ocean p-0 text-white sm:inset-8">
        <DialogTitle className="sr-only">Galeria de {houseName}</DialogTitle>
        <div className="relative min-h-0 flex-1"><Image src={images[index]} alt={`${houseName} — imagem ${index + 1}`} fill sizes="100vw" className="object-contain" priority />
          <DialogClose aria-label="Fechar galeria" render={<Button variant="ghost" size="icon-lg" className="absolute right-4 top-4 z-10 rounded-full bg-black/40 text-white hover:bg-black/60 hover:text-white" />}><X aria-hidden="true" /></DialogClose>
          {total > 1 && <><Button type="button" variant="ghost" size="icon-lg" aria-label="Imagem anterior" onClick={previous} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white hover:bg-black/60 hover:text-white"><ChevronLeft aria-hidden="true" /></Button><Button type="button" variant="ghost" size="icon-lg" aria-label="Imagem seguinte" onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white hover:bg-black/60 hover:text-white"><ChevronRight aria-hidden="true" /></Button></>}
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1.5 text-sm font-medium" aria-live="polite">{index + 1} / {total}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
