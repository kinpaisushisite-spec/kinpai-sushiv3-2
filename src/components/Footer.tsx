"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebook, FaGoogle, FaTripadvisor } from "react-icons/fa";

export default function Footer() {
  const pathname = usePathname();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      if (pathname !== "/") {
        window.location.href = `/${href}`;
        return;
      }

      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-black/95 border-t border-white/10">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Sobre */}
          <div>
            <h3 className="font-display text-[#E7C36B] text-lg tracking-widest mb-4">
              Sobre
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Kinpai Sushi: Tradição, qualidade e luxo em cada prato.
            </p>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="font-display text-[#E7C36B] text-lg tracking-widest mb-4">
              Redes Sociais
            </h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/kinpaisushi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded border border-[#E7C36B] text-[#E7C36B] hover:bg-[#E7C36B] hover:text-black transition"
                title="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/kinpai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded border border-[#E7C36B] text-[#E7C36B] hover:bg-[#E7C36B] hover:text-black transition"
                title="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://www.google.com/search?q=kinpai+sushi+petr%C3%B3polis"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded border border-[#E7C36B] text-[#E7C36B] hover:bg-[#E7C36B] hover:text-black transition"
                title="Google"
              >
                <FaGoogle size={20} />
              </a>
              <a
                href="https://www.tripadvisor.com.br/Restaurant_Review-g317158-d12345678-Kinpai_Sushi-Petropolis_State_of_Rio_de_Janeiro.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded border border-[#E7C36B] text-[#E7C36B] hover:bg-[#E7C36B] hover:text-black transition"
                title="TripAdvisor"
              >
                <FaTripadvisor size={20} />
              </a>
            </div>
          </div>

          {/* Informações */}
          <div>
            <h3 className="font-display text-[#E7C36B] text-lg tracking-widest mb-4">
              Informações
            </h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-white text-sm">CNPJ:</p>
                <p className="text-stone-300 text-sm">08.273.490/0001-01</p>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Endereço:</p>
                <p className="text-stone-300 text-sm">
                  R. Gonçalves Dias, 423<br />
                  Valparaíso, Petrópolis - RJ<br />
                  25655-122
                </p>
              </div>
            </div>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-display text-[#E7C36B] text-lg tracking-widest mb-4">
              Contato
            </h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-white text-sm">Telefone:</p>
                <a
                  href="tel:+5524988622222"
                  className="text-stone-300 text-sm hover:text-[#E7C36B] transition"
                >
                  (24) 98862-2222
                </a>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Email:</p>
                <a
                  href="mailto:contato@kinpai.com.br"
                  className="text-stone-300 text-sm hover:text-[#E7C36B] transition"
                >
                  contato@kinpai.com.br
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Copyright */}
          <div className="text-center mb-6">
            <p className="text-stone-400 text-sm">
              © 2026 Kinpai Sushi. Todos os direitos reservados.
            </p>
          </div>

          {/* Credits */}
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/essencial_comunicacao/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-500 hover:text-[#E7C36B] transition text-xs"
            >
              <span>Desenvolvido por Essencial Comunicação</span>
              <Image
                src="https://instagram.fsdu12-1.fna.fbcdn.net/v/t51.2885-19/437088937_1138320360631209_4762393528477383593_n.jpg?stp=dst-jpg_s320x320_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby41MDAuYzIifQ&_nc_ht=instagram.fsdu12-1.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2QH_bHYXo5REUQTz5v8FMhpDgx4Atm959zG-Y77ApS8Q2bkNmCzTD_eOqz4nWQAl0poiVXLWvtMnaoMTCP1TlFjT&_nc_ohc=G6qDwNvaqioQ7kNvwEYehqs&_nc_gid=ZX1CNtFouWtNBv9WJGDvTw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afu3OSMNOzYxXZmOBJgDMY95ZrZJeukhIPW6wO8V1mviiw&oe=698D1AD8&_nc_sid=8b3546"
                alt="Essencial Comunicação"
                width={24}
                height={24}
                className="rounded-full"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
