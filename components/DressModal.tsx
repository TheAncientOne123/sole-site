"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, MessageCircle, Tag, Ruler } from "lucide-react";
import { Dress, CATEGORY_BADGE_COLORS } from "@/lib/dresses";

interface DressModalProps {
  dress: Dress | null;
  onClose: () => void;
}

export default function DressModal({ dress, onClose }: DressModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  // Reset selected size and lock body scroll when modal opens
  useEffect(() => {
    if (dress) {
      setSelectedSize(null);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [dress]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!dress) return null;

  const whatsappMessage = encodeURIComponent(
    `Hola! Me interesa el vestido "${dress.name}" (${dress.color})${
      selectedSize ? `, talla ${selectedSize}` : ""
    }. ¿Podría darme más información?`
  );

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={dress.name}
    >
      {/* Dim overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 bg-white w-full sm:max-w-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[95dvh] flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-sole-dark hover:bg-sole-pink hover:text-white transition-colors"
          aria-label="Cerrar"
        >
          <X size={18} />
        </button>

        <div className="overflow-y-auto flex flex-col sm:flex-row">
          {/* Image */}
          <div className="relative w-full sm:w-2/5 aspect-[3/4] sm:aspect-auto flex-shrink-0">
            <Image
              src={dress.image}
              alt={dress.name}
              fill
              sizes="(max-width: 640px) 100vw, 40vw"
              className="object-cover"
              priority
            />
            {/* Category badge over image */}
            <span
              className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full ${
                CATEGORY_BADGE_COLORS[dress.category]
              }`}
            >
              {dress.category}
            </span>
          </div>

          {/* Details */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col gap-5 overflow-y-auto">
            {/* Title */}
            <div>
              <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-sole-dark leading-tight mb-1">
                {dress.name}
              </h2>
              <p className="text-sole-gray text-sm">{dress.color}</p>
            </div>

            {/* Description */}
            <p className="text-sole-gray text-sm leading-relaxed">{dress.description}</p>

            {/* Price */}
            <div className="flex items-center gap-3 bg-sole-pink-light rounded-2xl px-5 py-4">
              <div className="w-10 h-10 rounded-full bg-sole-pink/15 flex items-center justify-center flex-shrink-0">
                <Tag size={18} className="text-sole-pink" />
              </div>
              <div>
                <p className="text-xs text-sole-gray font-medium uppercase tracking-wide">
                  Precio de renta
                </p>
                <p className="text-sole-pink font-bold text-2xl font-playfair">
                  ${dress.rentalPrice.toLocaleString("es-MX")}{" "}
                  <span className="text-sm font-normal text-sole-gray">MXN</span>
                </p>
                <p className="text-xs text-sole-gray mt-0.5">
                  Solo informativo · el pago se realiza en tienda
                </p>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Ruler size={16} className="text-sole-pink" />
                <p className="text-sm font-semibold text-sole-dark">
                  Tallas disponibles
                  {selectedSize && (
                    <span className="ml-2 text-sole-pink font-bold">— {selectedSize}</span>
                  )}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {dress.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                    className={`w-12 h-12 rounded-xl text-sm font-semibold border-2 transition-all duration-150 ${
                      selectedSize === size
                        ? "bg-sole-pink border-sole-pink text-white shadow-md shadow-sole-pink/30 scale-105"
                        : "bg-white border-gray-200 text-sole-dark hover:border-sole-pink hover:text-sole-pink"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <p className="text-xs text-sole-gray/70 leading-relaxed">
              * Esta página es solo de referencia. No se realizan pagos ni reservas en línea.
              Para rentar un vestido, visítanos en tienda o contáctanos por WhatsApp.
            </p>

            {/* CTA */}
            <a
              href={`https://wa.me/5218001234567?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-sole-pink hover:bg-sole-pink-dark text-white font-semibold py-4 rounded-2xl shadow-lg shadow-sole-pink/30 hover:-translate-y-0.5 transition-all duration-200 text-base mt-auto"
            >
              <MessageCircle size={20} />
              Pedir informes por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
