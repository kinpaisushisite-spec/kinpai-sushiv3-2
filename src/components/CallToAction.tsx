"use client";

import OrderButtons from "./OrderButtons";

export default function CallToAction() {
  return (
    <section className="relative bg-black py-20">
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E7C36B]/5 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <span className="text-xs uppercase tracking-[0.6em] text-[#E7C36B]">
          Pronto para saborear?
        </span>
        <h2 className="font-display mt-6 text-2xl tracking-[0.2em] text-white sm:text-3xl md:text-4xl">
          Faça seu pedido agora
        </h2>
        <p className="mt-6 text-base text-stone-300 sm:text-lg">
          Escolha a plataforma de sua preferência e receba o melhor da culinária japonesa
        </p>
        
        <div className="mt-12">
          <OrderButtons variant="section" showTitle={false} />
        </div>
      </div>
    </section>
  );
}
