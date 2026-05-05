import { MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from "@/components/icons/SocialIcons";

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    description: "Escríbenos directamente y con gusto te atendemos.",
    href: "https://wa.me/5218001234567",
    icon: WhatsAppIcon,
    bg: "bg-[#25D366]",
    hover: "hover:bg-[#1ebe5d]",
    text: "Enviar mensaje",
  },
  {
    name: "Instagram",
    description: "Síguenos para ver nuestras últimas novedades y colecciones.",
    href: "https://instagram.com/solerentadevestidos",
    icon: InstagramIcon,
    bg: "bg-gradient-to-br from-[#E91E8C] via-[#C0157A] to-[#8B0057]",
    hover: "hover:opacity-90",
    text: "@solerentadevestidos",
  },
  {
    name: "Facebook",
    description: "Encuéntranos en Facebook para más información y reseñas.",
    href: "#",
    icon: FacebookIcon,
    bg: "bg-[#1877F2]",
    hover: "hover:bg-[#1566d9]",
    text: "Visitar página",
  },
];

export default function Contact() {
  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sole-pink font-semibold text-sm tracking-widest uppercase mb-3">
            Contacto
          </p>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-sole-dark mb-4">
            Estamos aquí para ti
          </h2>
          <p className="text-sole-gray text-lg max-w-xl mx-auto">
            Comunícate con nosotros por cualquiera de nuestras redes. Estaremos felices de
            ayudarte a encontrar el vestido perfecto.
          </p>
        </div>

        {/* Social cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {SOCIAL_LINKS.map(({ name, description, href, icon: Icon, bg, hover, text }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`${bg} ${hover} w-16 h-16 rounded-2xl flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon width={30} height={30} className="text-white" />
              </div>
              <h3 className="font-playfair font-bold text-xl text-sole-dark mb-2">{name}</h3>
              <p className="text-sole-gray text-sm leading-relaxed mb-5">{description}</p>
              <span
                className={`mt-auto ${bg} text-white text-sm font-semibold px-5 py-2.5 rounded-full ${hover} transition-opacity`}
              >
                {text}
              </span>
            </a>
          ))}
        </div>

        {/* Location row */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-sole-pink-light px-6 py-4 rounded-full">
            <MapPin size={20} className="text-sole-pink flex-shrink-0" />
            <span className="text-sole-dark font-medium">
              Calz Gómez Morín 16, Torreon, Mexico 27276
            </span>
            <a
              href="https://maps.app.goo.gl/fqxCoJpyYAcsbwX46?g_st=iw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sole-pink font-semibold hover:underline text-sm ml-1"
            >
              Ver en Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
