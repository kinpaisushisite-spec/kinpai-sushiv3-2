"use client";

import { motion } from "framer-motion";

interface OrderButtonsProps {
  variant?: "hero" | "section";
  showTitle?: boolean;
}

export default function OrderButtons({ variant = "section", showTitle = true }: OrderButtonsProps) {
  const isHero = variant === "hero";

  const containerClass = isHero
    ? "mt-8 flex flex-col items-center gap-4"
    : "flex flex-col items-center gap-6";

  const titleClass = isHero
    ? "text-sm uppercase tracking-[0.4em] text-[#E7C36B] mb-2"
    : "text-base uppercase tracking-[0.4em] text-[#E7C36B] mb-4";

  const buttonsClass = isHero
    ? "flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
    : "flex flex-col sm:flex-row gap-4 w-full max-w-2xl";

  return (
    <div className={containerClass}>
      {showTitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className={titleClass}
        >
          Faça seu pedido
        </motion.p>
      )}
      <div className={buttonsClass}>
        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          href="https://api.whatsapp.com/send/?phone=5524988622222&text=Ol%C3%A1%21+Gostaria+de+fazer+um+pedido&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 rounded-lg bg-[#25D366] px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-[#20BA5A] hover:shadow-lg hover:shadow-[#25D366]/20"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          <span>WhatsApp</span>
        </motion.a>

        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          href="https://www.ifood.com.br/delivery/petropolis-rj/kinpai-sushi-valparaiso/30557874-9aa9-4d08-a2b9-080cdc921a9f"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 rounded-lg bg-[#EA1D2C] px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-[#D01826] hover:shadow-lg hover:shadow-[#EA1D2C]/20"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm-1 5v10l8-5-8-5z"/>
          </svg>
          <span>iFood</span>
        </motion.a>

        <motion.a
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          href="https://xmenu.com.br/pedidos/?loja=19665"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 rounded-lg bg-[#E7C36B] px-6 py-4 text-sm font-semibold text-black transition-all hover:bg-[#d4b05f] hover:shadow-lg hover:shadow-[#E7C36B]/20"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          <span>xMenu</span>
        </motion.a>
      </div>
    </div>
  );
}
