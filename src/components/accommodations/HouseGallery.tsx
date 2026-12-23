"use client";

import Image from "next/image";
import { useState } from "react";
import type { Accommodation } from "@/data/accommodations";
import { GalleryLightbox } from "@/components/accommodations/GalleryLightbox";

export function HouseGallery({ accommodation }: { accommodation: Accommodation }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const openImage = (index: number) => { setSelectedIndex(index); setLightboxOpen(true); };

  return <><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(15rem,1fr)]"><button type="button" onClick={() => openImage(0)} className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><Image src={accommodation.gallery[0]} alt={`${accommodation.name} — vista principal`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /></button><div className="grid grid-cols-2 gap-3 lg:grid-cols-1">{accommodation.gallery.slice(1).map((image, index) => <button key={image} type="button" onClick={() => openImage(index + 1)} className="group relative aspect-[4/3] overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise"><Image src={image} alt={`${accommodation.name} — ${index === 0 ? "interior" : "vista"}`} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /></button>)}</div></div><GalleryLightbox houseName={accommodation.name} images={accommodation.gallery} index={selectedIndex} open={lightboxOpen} onOpenChange={setLightboxOpen} onIndexChange={setSelectedIndex} /></>;
}
