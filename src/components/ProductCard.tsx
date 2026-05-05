"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { JerseyMockVisual } from "@/components/JerseyMockVisual";
import type { JerseyVisualVariant, ProductRow } from "@/types/product";

const DEFAULT_SIZES = ["P", "M", "G", "GG"];

const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+55 71 93300-4548";

function buildWhatsAppUrl(product: ProductRow, size: string) {
  const digits = whatsappNumber.replace(/\D/g, "");
  if (!digits) return "#";

  const price = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  const text = [
    `Olá! Quero comprar uma camisa da Ric Sports.`,
    ``,
    `*Produto:* ${product.name}`,
    `*Tamanho:* ${size}`,
    `*Valor:* ${price}`,
  ].join("\n");

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

type ProductCardProps = {
  product: ProductRow;
  featured?: boolean;
};

export function ProductCard({ product, featured = false }: ProductCardProps) {
  const sizes = useMemo(() => {
    const list = product.sizes?.filter(Boolean);
    return list?.length ? list : DEFAULT_SIZES;
  }, [product.sizes]);

  const [size, setSize] = useState(sizes[0] ?? "M");

  const delivery =
    product.delivery_type === "pre_venda" ? "pre_venda" : "pronta_entrega";

  const waHref = buildWhatsAppUrl(product, size);

  const mockVariant: JerseyVisualVariant =
    product.catalog_visual ?? "fusion_split";

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#090d14]/95 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition duration-300 hover:border-[#d4af37]/50">
      <div className="relative aspect-[4/4.2] w-full overflow-hidden lg:aspect-[4/4.35]">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <JerseyMockVisual variant={mockVariant} />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#001A33]/90 via-transparent to-transparent" />

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
          {featured ? (
            <span className="rounded-full bg-[#f4d100] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-[#101010]">
              Mais vendida
            </span>
          ) : null}
          {delivery === "pronta_entrega" ? (
            <span className="rounded-full border border-[#39FF14]/40 bg-[#001A33]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#39FF14]">
              Pronta entrega
            </span>
          ) : (
            <span className="rounded-full border border-[#FDFD33]/60 bg-[#001A33]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#FDFD33]">
              Pré-venda
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 border-t border-white/10 p-3.5 sm:p-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold leading-snug text-white sm:text-lg">
            {product.name}
          </h2>
          <p className="text-lg font-bold tracking-tight text-[#D4AF37] sm:text-xl">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(product.price)}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDFD33]/70">
            Tamanhos disponíveis
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((s) => {
              const active = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-h-8.5 min-w-[2.35rem] rounded-full px-2 text-sm font-semibold transition ${
                    active
                      ? "border border-[#FDFD33] bg-[#FDFD33] text-[#001A33] shadow-[0_0_16px_rgba(253,253,51,0.45)]"
                      : "border border-white/20 bg-[#001A33]/60 text-white/90 hover:border-[#39FF14]/50 hover:shadow-[0_0_12px_rgba(57,255,20,0.25)]"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto pt-0.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10.5 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white shadow-[0_0_18px_rgba(37,211,102,0.35)] transition hover:bg-[#1da851] hover:shadow-[0_0_28px_rgba(37,211,102,0.55)] active:scale-[0.99]"
          >
            <svg
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Pedir no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
 