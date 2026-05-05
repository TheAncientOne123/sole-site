import { MessageCircle, ChevronDown } from "lucide-react";
import { InstagramIcon } from "@/components/icons/SocialIcons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-40 h-40 bg-white/5 rounded-full pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        {/* Logo emblem */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center shadow-2xl">
            <span className="font-playfair font-bold text-white text-5xl leading-none select-none">
              S
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-playfair font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4">
          Solé Renta de Vestidos
        </h1>

        {/* Sub-headline */}
        <p className="text-white/80 text-sm sm:text-base tracking-[0.3em] uppercase mb-6 font-inter">
          Tienda de Ropa de Mujer · Torreon, Mexico
        </p>

        {/* Tagline */}
        <p className="text-white/90 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-inter">
          ¿No tienes nada que ponerte para ese evento especial?{" "}
          <span className="font-semibold text-white">
            Estamos felices de ayudarte.
          </span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/5218001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white text-sole-pink font-semibold px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 text-base w-full sm:w-auto justify-center"
          >
            <MessageCircle size={20} />
            Escríbenos por WhatsApp
          </a>
          <a
            href="#catalogo"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/40 text-white font-semibold px-7 py-3.5 rounded-full hover:bg-white/20 transition-all duration-200 text-base w-full sm:w-auto justify-center"
          >
            Ver catálogo
          </a>
        </div>

        {/* Instagram handle */}
        <div className="mt-10">
          <a
            href="https://instagram.com/solerentadevestidos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
          >
            <InstagramIcon width={16} height={16} />
            @solerentadevestidos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#nosotros"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll hacia abajo"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
}
