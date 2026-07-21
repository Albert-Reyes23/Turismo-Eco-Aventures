import catalina from "../assets/excursions/isla-catalina.webp";
import saona from "../assets/excursions/isla-saona.webp";
import rincon from "../assets/excursions/playa-rincon.webp";

export const excursions = [
  {
    id: 1,
    slug: "catalina-island",
    title: "Catalina Island & Altos de Chavón",
    price: 119,
    image: catalina,
    duration: "Full Day",
    tags: ["Snorkeling", "Cultural Tour"],
  },

  {
    id: 2,
    slug: "saona-vip",
    title: "Saona VIP Mano Juan + 3 Beaches",
    price: 129,
    image: saona,
    duration: "Full Day",
    tags: ["VIP Experience", "Natural Pool"],
  },

  {
    id: 3,
    slug: "playa-rincon",
    title: "Playa Rincón + Cayo Levantado",
    price: 149,
    image: rincon,
    duration: "Full Day",
    tags: ["Waterfall", "Bacardi Island"],
  },
];