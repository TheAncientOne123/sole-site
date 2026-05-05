export type Category = "Todas" | "Novias" | "Otoño-Invierno" | "Temporada 2025" | "Remate";

export interface Dress {
  id: number;
  name: string;
  category: Exclude<Category, "Todas">;
  image: string;
  color: string;
  sizes: string[];
  rentalPrice: number;
  description: string;
}

export const DRESSES: Dress[] = [
  {
    id: 1,
    name: "Vestido Novia Clásico",
    category: "Novias",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b6cd?w=800&q=85",
    color: "Blanco",
    sizes: ["XS", "S", "M", "L"],
    rentalPrice: 850,
    description:
      "Vestido de novia clásico con silueta en A, escote en V y detalles en encaje. Perfecto para una boda íntima o en jardín.",
  },
  {
    id: 2,
    name: "Vestido Novia Romántico",
    category: "Novias",
    image: "https://images.unsplash.com/photo-1519657337289-077653f724ed?w=800&q=85",
    color: "Marfil",
    sizes: ["S", "M", "L"],
    rentalPrice: 950,
    description:
      "Diseño romántico con falda voluminosa, bordados florales y manga larga. Ideal para novias que buscan un look de cuento.",
  },
  {
    id: 3,
    name: "Vestido Novia Moderno",
    category: "Novias",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85",
    color: "Blanco",
    sizes: ["XS", "S", "M"],
    rentalPrice: 780,
    description:
      "Línea minimalista y moderna, corte recto con espalda abierta. La opción perfecta para la novia contemporánea.",
  },
  {
    id: 4,
    name: "Vestido Novia Princesa",
    category: "Novias",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=85",
    color: "Crema",
    sizes: ["S", "M", "L", "XL"],
    rentalPrice: 1100,
    description:
      "Estilo princesa con falda amplia y corpiño con pedrería. Harás tu entrada triunfal en el día más especial.",
  },
  {
    id: 5,
    name: "Vestido Otoño Borgoña",
    category: "Otoño-Invierno",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=85",
    color: "Borgoña",
    sizes: ["XS", "S", "M", "L"],
    rentalPrice: 550,
    description:
      "Vestido largo en tono borgoña, tela satinada con escote asimétrico. Perfecto para cenas elegantes y eventos de otoño.",
  },
  {
    id: 6,
    name: "Vestido Terciopelo Noche",
    category: "Otoño-Invierno",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=85",
    color: "Negro",
    sizes: ["S", "M", "L"],
    rentalPrice: 620,
    description:
      "Terciopelo negro de manga larga con corte sirena. Elegancia atemporal para cócteles, galas y eventos formales.",
  },
  {
    id: 7,
    name: "Vestido Elegante Vino",
    category: "Otoño-Invierno",
    image: "https://images.unsplash.com/photo-1562572159-4efc207f5aff?w=800&q=85",
    color: "Vino",
    sizes: ["XS", "S", "M"],
    rentalPrice: 490,
    description:
      "Vestido de gasa en tono vino con plisado delicado. Ideal para damas de honor o invitada de honor en boda de otoño.",
  },
  {
    id: 8,
    name: "Vestido Cocktail Invierno",
    category: "Otoño-Invierno",
    image: "https://images.unsplash.com/photo-1594938298603-376cf0997f51?w=800&q=85",
    color: "Azul noche",
    sizes: ["S", "M", "L", "XL"],
    rentalPrice: 530,
    description:
      "Vestido midi de cocktail en azul noche con detalles metálicos. Sofisticado y cómodo para fiestas de invierno.",
  },
  {
    id: 9,
    name: "Vestido Fiesta Rosa",
    category: "Temporada 2025",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=85",
    color: "Rosa",
    sizes: ["XS", "S", "M", "L"],
    rentalPrice: 450,
    description:
      "Tendencia 2025: rosa vibrante con escote corazón y falda en capas de tul. Perfecto para XV años o fiesta de graduación.",
  },
  {
    id: 10,
    name: "Vestido Coral Verano",
    category: "Temporada 2025",
    image: "https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=800&q=85",
    color: "Coral",
    sizes: ["S", "M", "L"],
    rentalPrice: 390,
    description:
      "Ligero y fresco en coral con tirantes finos y falda fluida. Ideal para eventos al aire libre, bautizos y reuniones.",
  },
  {
    id: 11,
    name: "Vestido Floral Primavera",
    category: "Temporada 2025",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=85",
    color: "Multicolor",
    sizes: ["XS", "S", "M", "L", "XL"],
    rentalPrice: 420,
    description:
      "Estampado floral primaveral con silueta en A y lazos en cintura. Versátil para bodas de día, baby shower o comunión.",
  },
  {
    id: 12,
    name: "Vestido Minimalista Blanco",
    category: "Temporada 2025",
    image: "https://images.unsplash.com/photo-1533659124865-d6072dc035e1?w=800&q=85",
    color: "Blanco",
    sizes: ["XS", "S", "M"],
    rentalPrice: 380,
    description:
      "Corte limpio y minimalista en blanco. La tendencia clean girl de 2025 para quien prefiere la elegancia sin adornos.",
  },
  {
    id: 13,
    name: "Vestido Remate Rojo",
    category: "Remate",
    image: "https://images.unsplash.com/photo-1551803091-e20673f15770?w=800&q=85",
    color: "Rojo",
    sizes: ["S", "M"],
    rentalPrice: 280,
    description:
      "Vestido rojo de noche con escote pronunciado y abertura en pierna. Precio especial de remate, ¡aprovéchalo!",
  },
  {
    id: 14,
    name: "Vestido Esmeralda Remate",
    category: "Remate",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=85",
    color: "Verde esmeralda",
    sizes: ["M", "L"],
    rentalPrice: 260,
    description:
      "Verde esmeralda intenso con detalle de hombros caídos. Precio de remate por temporada. Disponibilidad limitada.",
  },
  {
    id: 15,
    name: "Vestido Lila Especial",
    category: "Remate",
    image: "https://images.unsplash.com/photo-1601063476271-a159c71ab0b3?w=800&q=85",
    color: "Lila",
    sizes: ["XS", "S"],
    rentalPrice: 240,
    description:
      "Encantador vestido lila con volantes y bordados florales. Talla pequeña, precio especial. Perfecto para eventos casuales.",
  },
  {
    id: 16,
    name: "Vestido Dorado Festivo",
    category: "Remate",
    image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800&q=85",
    color: "Dorado",
    sizes: ["S", "M", "L"],
    rentalPrice: 300,
    description:
      "Brillo y glamour en dorado metalizado con drapeado lateral. En remate por cambio de temporada. ¡Ideal para año nuevo o gala!",
  },
];

export const CATEGORIES: Category[] = [
  "Todas",
  "Novias",
  "Otoño-Invierno",
  "Temporada 2025",
  "Remate",
];

export const CATEGORY_BADGE_COLORS: Record<Exclude<Category, "Todas">, string> = {
  Novias: "bg-rose-100 text-rose-700",
  "Otoño-Invierno": "bg-amber-100 text-amber-700",
  "Temporada 2025": "bg-pink-100 text-pink-700",
  Remate: "bg-red-100 text-red-700",
};
