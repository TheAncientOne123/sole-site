import { MapPin, Clock, Sparkles, Heart } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Heart,
    title: "Vestidos para toda ocasión",
    description:
      "Desde bodas hasta graduaciones, quinceañeras y fiestas especiales. Tenemos el vestido perfecto para ti.",
  },
  {
    icon: Sparkles,
    title: "Las últimas tendencias",
    description:
      "Renovamos constantemente nuestro catálogo con las colecciones más actuales de temporada.",
  },
  {
    icon: Clock,
    title: "Proceso sencillo",
    description:
      "Ven a visitarnos, elige tu vestido favorito y llévalo para tu evento. Así de simple.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sole-pink font-semibold text-sm tracking-widest uppercase mb-3">
            Sobre Nosotros
          </p>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-sole-dark mb-6">
            Tu mejor aliada para{" "}
            <span className="text-sole-pink">lucir perfecta</span>
          </h2>
          <p className="text-sole-gray text-lg max-w-2xl mx-auto leading-relaxed">
            En <strong className="text-sole-dark">Solé Renta de Vestidos</strong> creemos que cada
            mujer merece sentirse especial en cada evento. Contamos con un amplio catálogo de vestidos
            elegantes, modernos y de temporada para que encuentres el que más te guste.
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="text-center p-8 rounded-2xl bg-sole-pink-light hover:shadow-lg transition-shadow group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-sole-pink/10 mb-5 group-hover:bg-sole-pink/20 transition-colors">
                <Icon size={26} className="text-sole-pink" />
              </div>
              <h3 className="font-playfair font-bold text-xl text-sole-dark mb-3">{title}</h3>
              <p className="text-sole-gray leading-relaxed text-sm">{description}</p>
            </div>
          ))}
        </div>

        {/* Location card */}
        <div className="bg-gradient-to-r from-sole-pink to-sole-pink-dark rounded-3xl p-8 lg:p-12 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MapPin size={20} className="text-white" />
                </div>
                <p className="font-semibold text-white/80 text-sm tracking-wide uppercase">
                  Encuéntranos
                </p>
              </div>
              <h3 className="font-playfair font-bold text-2xl lg:text-3xl mb-2">
                Calz Gómez Morín 16
              </h3>
              <p className="text-white/80 text-lg">Torreon, Mexico 27276</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://maps.app.goo.gl/fqxCoJpyYAcsbwX46?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white text-sole-pink font-semibold px-6 py-3 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-sm justify-center"
              >
                <MapPin size={16} />
                Ver en Maps
              </a>
              <a
                href="https://wa.me/5218001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-200 text-sm justify-center"
              >
                Pedir informes
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
