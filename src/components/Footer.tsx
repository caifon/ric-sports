import { MessageCircle } from "lucide-react";
import Image from "next/image";

const whatsappDisplay = "+55 71 93300-4548";
const whatsappDigits = whatsappDisplay.replace(/\D/g, "");
const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
  "Olá! Quero comprar uma camisa da Ric Sports."
)}`;
const email = "ricsportss@gmail.com";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/10 bg-[#070b12]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:pr-24 xl:pr-28">
        <div className="rounded-3xl border border-white/10 bg-[#0b1018]/85 p-6 text-center shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:p-8">
          <div className="mx-auto inline-flex items-center gap-3">
            <Image
              src="/ric-sports-logo.png"
              alt="Ric Sports"
              width={36}
              height={36}
              className="h-12 w-12 rounded-2xl object-cover"
            />
            <span className="text-2xl font-black uppercase tracking-tight">Ric Sports</span>
          </div>

          <p className="mt-3 text-sm text-white/60 sm:text-base">
            Camisas premium com compra rápida e atendimento direto no WhatsApp.
          </p>

          <div className="mt-6 grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#060a12] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4d100]">
                Contato
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-white/90 hover:text-[#39FF14]"
              >
                <MessageCircle className="h-4 w-4" />
                {whatsappDisplay}
              </a>
              <a
                href={`mailto:${email}`}
                className="mt-2 block text-base text-white/75 hover:text-[#f4d100]"
              >
                {email}
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#060a12] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4d100]">
                Navegação
              </p>
              <div className="mt-2 space-y-1">
                <a href="#catalogo" className="block text-base text-white/80 hover:text-white">
                  Camisas
                </a>
                <a href="#como-funciona" className="block text-base text-white/80 hover:text-white">
                  Como funciona
                </a>
                <a href="#avaliacoes" className="block text-base text-white/80 hover:text-white">
                  Avaliações
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#060a12] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f4d100]">
                Atendimento
              </p>
              <p className="mt-2 text-base text-white/80">Segunda a sábado</p>
              <p className="text-base text-white/80">08:00 às 18:00</p>
              <p className="mt-2 text-base text-white/80">
                Entregas em Salvador/BA e região
              </p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 text-base font-bold text-white shadow-[0_0_24px_rgba(37,211,102,0.45)] transition hover:brightness-110"
          >
            <MessageCircle className="h-5 w-5" />
            Finalizar pedido no WhatsApp
          </a>

          <p className="mt-5 text-sm text-white/50">
            © {new Date().getFullYear()} Ric Sports. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
