import { MessageCircle } from "lucide-react";

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+55 71 93300-4548";

function waHref(text: string) {
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return "#";
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function FloatingActionRail() {
  const whatsapp = waHref("Olá! Quero comprar uma camisa da Ric Sports.");

  return (
    <a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="pointer-events-auto fixed bottom-5 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_30px_rgba(37,211,102,0.6)] transition hover:scale-105 hover:brightness-110 sm:h-16 sm:w-16 sm:right-5"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />
    </a>
  );
}

export function FloatingActionRailMobile() {
  return null;
}
