"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import {
  DRESSES,
  CATEGORIES,
  CATEGORY_BADGE_COLORS,
  type Category,
  type Dress,
} from "@/lib/dresses";
import DressModal from "@/components/DressModal";

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todas");
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);

  const filtered =
    activeCategory === "Todas"
      ? DRESSES
      : DRESSES.filter((d) => d.category === activeCategory);

  return (
    <section id="catalogo" className="py-20 lg:py-28 bg-sole-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sole-pink font-semibold text-sm tracking-widest uppercase mb-3">
            Catálogo
          </p>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-sole-dark mb-4">
            Nuestros Vestidos
          </h2>
          <p className="text-sole-gray text-lg max-w-xl mx-auto">
            Explora nuestra colección y encuentra el vestido ideal para tu próximo evento.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-sole-pink text-white shadow-md shadow-sole-pink/30 scale-105"
                  : "bg-white text-sole-gray border border-gray-200 hover:border-sole-pink hover:text-sole-pink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dress grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dress) => (
            <DressCard key={dress.id} dress={dress} onSelect={setSelectedDress} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p className="text-sole-gray mb-5 text-base">
            ¿Te interesa alguno? Contáctanos para apartar tu vestido.
          </p>
          <a
            href="https://wa.me/5218001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-sole-pink hover:bg-sole-pink-dark text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-sole-pink/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            <MessageCircle size={20} />
            Preguntar por WhatsApp
          </a>
        </div>
      </div>

      {/* Dress detail modal */}
      <DressModal dress={selectedDress} onClose={() => setSelectedDress(null)} />
    </section>
  );
}

function DressCard({
  dress,
  onSelect,
}: {
  dress: Dress;
  onSelect: (dress: Dress) => void;
}) {
  return (
    <button
      onClick={() => onSelect(dress)}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sole-pink focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={dress.image}
          alt={dress.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Category badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full ${
            CATEGORY_BADGE_COLORS[dress.category]
          } backdrop-blur-sm`}
        >
          {dress.category}
        </span>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-sole-pink text-xs font-bold px-4 py-2 rounded-full shadow-md">
            Ver detalles
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-playfair font-semibold text-sole-dark text-base leading-snug mb-1">
          {dress.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sole-gray text-xs">{dress.color}</p>
          <p className="text-sole-pink font-bold text-sm">
            ${dress.rentalPrice.toLocaleString("es-MX")}
            <span className="text-sole-gray font-normal text-xs"> MXN</span>
          </p>
        </div>
      </div>
    </button>
  );
}
