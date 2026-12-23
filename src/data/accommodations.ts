export type AccommodationAmenity = {
  icon: string;
  label: string;
};

export type Accommodation = {
  id: string;
  slug: "casa-lagoa-vista" | "refugio-tropical" | "villa-duna";
  name: string;
  shortDescription: string;
  description: string;
  pricePerNightMZN: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  amenities: AccommodationAmenity[];
  gallery: string[];
  highlights: string[];
};

export const accommodations: Accommodation[] = [
  {
    id: "lagoa",
    slug: "casa-lagoa-vista",
    name: "Casa Lagoa Vista",
    shortDescription: "Uma casa luminosa, com deck e uma vista que convida a ficar mais um dia.",
    description: "Desperte com o som suave das águas da lagoa do Bilene. A Casa Lagoa Vista combina arquitetura costeira contemporânea com materiais naturais locais, oferecendo um terraço panorâmico espaçoso, sala de estar aberta para a brisa marinha e acesso direto à margem.",
    pricePerNightMZN: 14500,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    amenities: [
      { icon: "Wifi", label: "Wi-Fi" },
      { icon: "AirVent", label: "Ar condicionado" },
      { icon: "Waves", label: "Acesso à lagoa" },
      { icon: "Car", label: "Estacionamento" },
    ],
    gallery: [
      "/images/accommodations/casa-lagoa-vista-exterior.jpg",
      "/images/accommodations/casa-lagoa-vista-living-room.jpg",
    ],
    highlights: ["Vista panorâmica", "Primeira linha da lagoa", "Deck privado"],
  },
  {
    id: "tropical",
    slug: "refugio-tropical",
    name: "Refúgio Tropical",
    shortDescription: "Privacidade, jardim verdejante e a calma perfeita para uma escapadinha.",
    description: "Envolvida por palmeiras e vegetação nativa exuberante, a suíte Refúgio Tropical foi desenhada para casais e pequenas famílias que procuram privacidade total, banhos relaxantes na piscina privativa e manhãs tranquilas no jardim.",
    pricePerNightMZN: 11800,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1, // TODO: confirmar com cliente
    amenities: [
      { icon: "Wifi", label: "Wi-Fi" },
      { icon: "AirVent", label: "Ar condicionado" },
      { icon: "Trees", label: "Jardim privado" },
      { icon: "Bath", label: "Piscina exclusiva" },
    ],
    gallery: [
      "/images/accommodations/refugio-tropical.jpg",
      "/images/accommodations/casa-lagoa-vista-pool-terrace.jpg", // TODO: confirmar imagem do Refúgio Tropical
    ],
    highlights: ["Jardim privado", "Piscina serena", "Duas suítes"],
  },
  {
    id: "duna",
    slug: "villa-duna",
    name: "Villa Duna",
    shortDescription: "Espaço generoso para reunir família e amigos perto das dunas do Bilene.",
    description: "Ideal para grupos de amigos ou famílias alargadas, a Villa Duna ergue-se junto às dunas douradas com amplas portas de vidro, terraço de madeira para refeições ao pôr do sol e acesso rápido às trilhas off-road.",
    pricePerNightMZN: 18500,
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 2, // TODO: confirmar com cliente
    amenities: [
      { icon: "Wifi", label: "Wi-Fi" },
      { icon: "Car", label: "Estacionamento" },
      { icon: "Users", label: "Ideal para grupos" },
      { icon: "BedDouble", label: "Três suítes" },
    ],
    gallery: [
      "/images/accommodations/villa-duna.jpg",
      "/images/accommodations/casa-lagoa-vista-suite.jpg", // TODO: confirmar imagem da Villa Duna
    ],
    highlights: ["Junto às dunas", "Área gourmet", "Vista para lagoa e dunas"],
  },
];

export function getAccommodationBySlug(slug: string) {
  return accommodations.find((accommodation) => accommodation.slug === slug);
}
