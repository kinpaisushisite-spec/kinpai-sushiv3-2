"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderButtonsProps {
  variant?: "hero" | "section";
}

export default function OrderButtons({ variant = "section" }: OrderButtonsProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full border border-white/40 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:border-white"
      >
        Faça seu pedido
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Modal centralizado */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="fixed left-1/2 top-1/2 z-[9999] w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#E7C36B]/30 bg-gradient-to-b from-stone-900 to-black p-8 shadow-2xl"
            >
              <h3 className="mb-6 text-center text-xl font-semibold tracking-wide text-white">
                Escolha como Pedir
              </h3>
              
              <div className="flex flex-col gap-4">
                <a
                  href="https://api.whatsapp.com/send/?phone=5524988622&text=Ol%C3%A1%21+Gostaria+de+fazer+um+pedido&type=phone_number&app_absent=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 rounded-lg bg-[#25D366] px-6 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-[#20BA5A] hover:shadow-lg hover:shadow-[#25D366]/40"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href="https://www.ifood.com.br/delivery/petropolis-rj/kinpai-sushi-valparaiso/30557874-9aa9-4d08-a2b9-080cdc921a9f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 rounded-lg bg-[#EA1D2C] px-6 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:bg-[#D01826] hover:shadow-lg hover:shadow-[#EA1D2C]/40"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm-1 5v10l8-5-8-5z"/>
                  </svg>
                  <span>iFood</span>
                </a>

                <a
                  href="https://xmenu.com.br/pedidos/?loja=19665"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-3 rounded-lg bg-[#E7C36B] px-6 py-4 text-base font-semibold text-black transition-all hover:scale-105 hover:bg-[#d4b05f] hover:shadow-lg hover:shadow-[#E7C36B]/40"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  <span>xMenu</span>
                </a>

                <a
                  href="/pedinosite"
                  className="group flex items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-stone-700 to-stone-800 px-6 py-4 text-base font-semibold text-white transition-all hover:scale-105 hover:from-stone-600 hover:to-stone-700 hover:shadow-lg hover:shadow-stone-700/40"
                  onClick={() => setIsOpen(false)}
                >
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9v-2h2v2zm0-4H9V7h2v6zm4 4h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  <span>Pedir pelo Site</span>
                </a>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-6 w-full rounded-lg border border-white/20 py-3 text-sm text-stone-300 transition hover:bg-white/5"
              >
                Cancelar
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
