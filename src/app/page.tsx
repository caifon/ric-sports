import { CATALOG_STATIC } from "@/data/manto26-static";
import { FloatingActionRail, FloatingActionRailMobile } from "@/components/FloatingActionRail";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NeonHeroSection } from "@/components/NeonHeroSection";
import { ProductCard } from "@/components/ProductCard";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Flame, MessageCircle, Star } from "lucide-react";

const whatsappDigits = "5571933004548";
const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
  "Olá! Quero comprar uma camisa da Ric Sports."
)}`;

export default async function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#06080d] text-white">
      <ScrollProgress />
      <Navbar />
      <FloatingActionRail />
      <FloatingActionRailMobile />

      <main className="relative flex-1 pb-24 lg:pb-0">
        <NeonHeroSection />

        <section
          id="catalogo"
          className="relative mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-28 lg:px-8 lg:py-20 lg:pr-24 xl:pr-28"
          aria-label="Catálogo de produtos"
        >
          <RevealOnScroll>
            <div className="mb-10 flex flex-col gap-3 sm:mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f4d100]">
                Coleção
              </p>
              <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
                Camisas{" "}
                <span className="bg-gradient-to-r from-[#34d058] via-[#7dcf2f] to-[#d8cf18] bg-clip-text text-transparent">
                  Premium
                </span>
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed text-white/70 lg:text-xl">
                Modelos selecionados com tecido de alta performance. Tamanhos do
                P ao GG.
              </p>
            </div>
          </RevealOnScroll>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-8">
            {CATALOG_STATIC.map((product, index) => (
              <li key={product.id}>
                <RevealOnScroll delayMs={index * 80}>
                  <ProductCard product={product} featured={index === 0 || index === 2} />
                </RevealOnScroll>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="avaliacoes"
          className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:pr-24 xl:pr-28"
        >
          <RevealOnScroll>
            <div className="mb-10 text-center">
              <div className="mb-4 flex justify-center gap-1 text-[#f4d100]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-6 w-6 fill-current" />
                ))}
              </div>
              <h2 className="text-4xl font-black uppercase lg:text-5xl">
                Avaliação{" "}
                <span className="bg-gradient-to-r from-[#34d058] via-[#7dcf2f] to-[#d8cf18] bg-clip-text text-transparent">
                  4.9 / 5
                </span>
              </h2>
              <p className="mt-3 text-lg text-white/75 lg:text-2xl">
                Baseado em mais de 500 pedidos entregues
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                name: "Lucas M.",
                bought: "Comprou Camisa Amarela Masculina",
                text: '"Camisa idêntica à oficial, qualidade absurda. Chegou em 4 dias!"',
              },
              {
                name: "Mariana S.",
                bought: "Comprou Camisa Azul Feminina",
                text: '"Atendimento rápido no WhatsApp e entrega antes do prazo. Recomendo demais."',
              },
              {
                name: "Carlos R.",
                bought: "Cliente fiel",
                text: '"Tecido excelente, costura perfeita. Já é a terceira camisa que compro aqui."',
              },
            ].map((review, index) => (
              <RevealOnScroll key={review.name} delayMs={index * 90}>
                <article className="rounded-3xl border border-white/10 bg-[#0b1118]/90 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                  <div className="mb-4 flex gap-1 text-[#f4d100]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-white/95">{review.text}</p>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-r from-[#34d058] to-[#d8cf18] text-sm font-black text-black">
                      {review.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-xl font-semibold">{review.name}</p>
                      <p className="text-base text-white/65">{review.bought}</p>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20 lg:pr-24 xl:pr-28">
          <RevealOnScroll>
            <div className="rounded-[2rem] border border-[#d4af37]/35 bg-gradient-to-br from-[#12161f]/95 via-[#12161f]/92 to-[#1b1608]/85 p-8 shadow-[0_0_60px_rgba(212,175,55,0.12)] sm:p-10">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#3b1a1a] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider text-[#ff5555]">
                <Flame className="h-4 w-4" />
                Estoque limitado
              </p>
              <h3 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl lg:text-6xl">
                Os modelos{" "}
                <span className="bg-gradient-to-r from-[#34d058] via-[#7dcf2f] to-[#d8cf18] bg-clip-text text-transparent">
                  mais vendidos
                </span>{" "}
                estão acabando.
              </h3>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80 lg:text-2xl">
                A coleção 2026 tem produção limitada. Garanta a sua antes que
                esgote.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#25D366] px-8 text-xl font-bold text-white shadow-[0_0_30px_rgba(37,211,102,0.55)] transition hover:brightness-110 lg:min-h-16 lg:text-2xl"
              >
                <MessageCircle className="h-6 w-6" />
                Garantir minha camisa
              </a>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <Footer />
    </div>
  );
}
