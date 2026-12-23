export type ActivityCategory = "todas" | "aquaticas" | "dunas-terra" | "por-do-sol-lazer";
export type ActivityCategoryValue = Exclude<ActivityCategory, "todas">;

export type Activity = {
  id: string;
  slug: string;
  title: string;
  category: ActivityCategoryValue;
  description: string;
  duration: string;
  estimatedPriceMZN: number | null;
  image: string;
  whatsappMessage: string;
};

export const activities: Activity[] = [
  { id: "jet-ski", slug: "jet-ski", title: "Jet-ski", category: "aquaticas", description: "Adrenalina segura nas águas abertas e mornas da lagoa, com coletes e instrução incluídos.", duration: "45 min", estimatedPriceMZN: 3500, image: "/images/activities/jet-ski.jpg", whatsappMessage: "Olá! Gostaria de agendar um passeio de Jet-ski na Lagoa." },
  { id: "barco-natureza", slug: "barco-natureza", title: "Barco & Natureza", category: "aquaticas", description: "Travessia tranquila até à barra do Bilene para observação de aves costeiras e banhos em águas rasas.", duration: "2 horas", estimatedPriceMZN: 6000, image: "/images/activities/boat-nature-tour.jpg", whatsappMessage: "Olá! Gostaria de agendar o passeio Barco & Natureza." },
  { id: "motas-nas-dunas", slug: "motas-nas-dunas", title: "Motas nas Dunas", category: "dunas-terra", description: "Percursos guiados pelas dunas douradas com miradouros naturais sobre o Oceano Índico e a lagoa.", duration: "1h30", estimatedPriceMZN: 4800, image: "/images/activities/off-road-dunes.jpg", whatsappMessage: "Olá! Gostaria de agendar uma excursão de Motas nas Dunas." },
  { id: "caiaque-ao-amanhecer", slug: "caiaque-ao-amanhecer", title: "Caiaque ao Amanhecer", category: "aquaticas", description: "Remada serena pelas margens verdes da lagoa ao nascer do sol, ideal para casais e famílias.", duration: "1 hora", estimatedPriceMZN: 1800, image: "/images/activities/kayaking.jpg", whatsappMessage: "Olá! Gostaria de agendar Caiaque ao Amanhecer." },
  { id: "cruzeiro-por-do-sol", slug: "cruzeiro-por-do-sol", title: "Cruzeiro ao Pôr do Sol", category: "por-do-sol-lazer", description: "Passeio exclusivo ao entardecer com bebidas frescas a bordo enquanto o céu reflete na lagoa.", duration: "2 horas", estimatedPriceMZN: 7500, image: "/images/activities/sunset-cruise.jpg", whatsappMessage: "Olá! Gostaria de agendar um Cruzeiro ao Pôr do Sol." },
  { id: "piquenique-banco-areia", slug: "piquenique-banco-areia", title: "Piquenique no Banco de Areia", category: "por-do-sol-lazer", description: "Montagem privada com almofadas de linho, frutas tropicais frescas e sombra à beira da água.", duration: "3 horas", estimatedPriceMZN: 5200, image: "/images/activities/sandbank-picnic.jpg", whatsappMessage: "Olá! Gostaria de reservar o Piquenique no Banco de Areia." },
];

export function getActivitiesByCategory(category: ActivityCategory) {
  return category === "todas" ? activities : activities.filter((activity) => activity.category === category);
}
