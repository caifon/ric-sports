import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+55 71 93300-4548";
const doubtsMessage = encodeURIComponent(
  "Olá! Tenho uma dúvida sobre as camisas da Ric Sports."
);

function doubtsHref() {
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return "#";
  return `https://wa.me/${digits}?text=${doubtsMessage}`;
}

export function Navbar() {
  const href = doubtsHref();

  return (
    <header className="sticky top-0 z-50 border-b border-[#FDFD33]/20 bg-[#001A33]/55 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:h-[74px] lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-white transition hover:text-[#FDFD33]"
        >
          <Image
            src="/ric-sports-logo.png"
            alt="Ric Sports"
            width={40}
            height={40}
            className="h-10 w-10 rounded-md object-cover ring-1 ring-[#FDFD33]/30 lg:h-12 lg:w-12"
          />
          <span
            className="text-lg font-bold tracking-tight sm:text-xl lg:text-2xl"
            style={{
              textShadow:
                "0 0 12px rgba(212,175,55,0.55), 0 0 24px rgba(253,253,51,0.2)",
            }}
          >
            Ric Sports
          </span>
        </Link>
        <nav className="hidden items-center gap-10 text-sm text-white/80 lg:flex">
          <a href="#catalogo" className="transition hover:text-white">
            Camisas
          </a>
          <a href="#como-funciona" className="transition hover:text-white">
            Como funciona
          </a>
          <a href="#avaliacoes" className="transition hover:text-white">
            Avaliações
          </a>
        </nav>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#39FF14]/70 bg-[#001A33]/70 px-3 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(57,255,20,0.25)] backdrop-blur-md transition duration-300 hover:border-[#FDFD33] hover:shadow-[0_0_26px_rgba(253,253,51,0.45)] active:scale-[0.98] sm:px-4 sm:text-sm lg:hidden"
        >
          <MessageCircle
            className="h-4 w-4 text-[#39FF14] lg:h-5 lg:w-5"
            strokeWidth={2}
            aria-hidden
          />
          Dúvidas? WhatsApp
        </a>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden min-h-11 items-center justify-center rounded-full bg-[#f4d100] px-7 text-sm font-bold text-[#101010] transition hover:brightness-95 lg:inline-flex"
        >
          Comprar
        </a>
      </div>
    </header>
  );
}
