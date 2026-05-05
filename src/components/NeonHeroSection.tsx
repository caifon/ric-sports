import { ArrowRight, MessageCircle } from "lucide-react";

const whatsappDigits = "5571933004548";
const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
  "Olá! Quero comprar uma camisa da Ric Sports."
)}`;

export function NeonHeroSection() {
  return (
    <section
      className="relative min-h-[80svh] overflow-hidden lg:min-h-[calc(100svh-74px)]"
      aria-labelledby="hero-heading"
    >
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        src="/hero-loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03070f]/62 via-[#03070f]/42 to-[#03070f]/76" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#02060d]/72 via-[#02060d]/18 to-transparent" />

      <div className="relative flex min-h-[80svh] w-full items-end px-4 pb-10 sm:px-6 sm:pb-12 lg:min-h-[calc(100svh-74px)] lg:items-center lg:px-16 lg:pb-14 xl:px-20">
        <div className="max-w-2xl lg:max-w-[760px]">
          <p className="mb-5 inline-flex items-center rounded-full border border-[#D4AF37]/65 bg-[#0b111d]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#F4D100] lg:text-sm">
            Coleção 2026
          </p>
          <h1
            id="hero-heading"
            className="text-5xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-[92px] lg:leading-[0.9]"
          >
            Vista o manto.
            <span className="mt-2 block bg-gradient-to-r from-[#34d058] via-[#7dcf2f] to-[#d8cf18] bg-clip-text text-transparent">
              Sinta o jogo.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-2xl lg:max-w-[760px] lg:text-[36px] lg:leading-[1.2]">
            Camisas premium por 149,90 cada. Promoção especial: 2 por 269,90.
            Aceitamos cartões.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:max-w-xl sm:flex-row lg:mt-10 lg:max-w-[760px] lg:gap-5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 text-lg font-bold text-white shadow-[0_0_28px_rgba(37,211,102,0.55)] transition hover:brightness-110 lg:min-h-16 lg:text-2xl"
            >
              <MessageCircle className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
              Comprar no WhatsApp
            </a>
            <a
              href="#catalogo"
              className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/35 px-8 text-lg font-semibold text-white transition hover:border-[#d4af37]/70 lg:min-h-16 lg:text-2xl"
            >
              Ver modelos
              <ArrowRight className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
