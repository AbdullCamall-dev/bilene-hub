const whatsappPhone = "258845339421";

export const siteConfig = {
  name: "Bilene Hub — Refúgio de Paz e Sossego",
  location: "Praia do Bilene, Gaza, Moçambique",
  phones: ["+258 84 533 9421", "+258 84 912 5615"],
  instagram: "@BileneHub",
  instagramUrl: "https://www.instagram.com/BileneHub",
  copyrightYear: 2026,
  whatsappPhone,
  whatsappUrl: (message = "Olá! Gostaria de saber mais sobre o Bilene Hub.") =>
    `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`,
} as const;

export const createWhatsAppLink = siteConfig.whatsappUrl;
