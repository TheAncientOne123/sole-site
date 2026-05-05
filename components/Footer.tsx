import { MapPin, MessageCircle, Heart } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/icons/SocialIcons";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sole-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-sole-pink flex items-center justify-center shadow-md">
                <span className="font-playfair font-bold text-white text-lg leading-none">S</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-playfair font-bold text-lg text-white">Solé</span>
                <span className="text-xs tracking-widest uppercase text-sole-pink">
                  Renta de Vestidos
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Tu aliada de confianza para ese evento especial. Vestidos elegantes y modernos
              en Torreon.
            </p>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="font-semibold text-white mb-5 tracking-wide">Navegación</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-sole-pink transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-semibold text-white mb-5 tracking-wide">Contáctanos</h4>
            <div className="space-y-4">
              <a
                href="https://maps.app.goo.gl/fqxCoJpyYAcsbwX46?g_st=iw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <MapPin size={16} className="mt-0.5 flex-shrink-0 group-hover:text-sole-pink" />
                <span>Calz Gómez Morín 16, Torreon, Mexico 27276</span>
              </a>
              <a
                href="https://wa.me/5218001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <MessageCircle size={16} className="flex-shrink-0 group-hover:text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://instagram.com/solerentadevestidos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <InstagramIcon width={16} height={16} className="flex-shrink-0 group-hover:text-sole-pink" />
                <span>@solerentadevestidos</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm group"
              >
                <FacebookIcon width={16} height={16} className="flex-shrink-0 group-hover:text-[#1877F2]" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} Solé Renta de Vestidos. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1.5">
            Hecho con <Heart size={13} className="text-sole-pink" /> en Torreon, Mexico
          </p>
        </div>
      </div>
    </footer>
  );
}
