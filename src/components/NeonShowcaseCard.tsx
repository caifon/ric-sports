import type { ProductRow } from "@/types/product";
import { JerseyMockVisual } from "@/components/JerseyMockVisual";

type NeonShowcaseCardProps = {
  product: ProductRow;
};

export function NeonShowcaseCard({ product }: NeonShowcaseCardProps) {
  const visual = product.catalog_visual ?? "fusion_split";
  const formatted = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(product.price);

  return (
    <article
      className="group flex w-[min(100%,200px)] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-[#FDFD33]/45 bg-[#001A33]/35 shadow-[0_0_24px_rgba(253,253,51,0.12)] backdrop-blur-xl transition duration-300 hover:border-[#39FF14]/70 hover:shadow-[0_0_32px_rgba(57,255,20,0.35)] sm:w-full sm:max-w-[220px]"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <JerseyMockVisual variant={visual} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001A33]/85 via-transparent to-transparent" />
      </div>
      <div className="space-y-1 border-t border-white/10 px-3 py-3 sm:px-4 sm:py-3.5">
        <h3 className="text-left text-xs font-semibold leading-snug text-white sm:text-sm">
          {product.name}
        </h3>
        <p className="text-sm font-bold tracking-tight text-[#D4AF37] sm:text-base">
          {formatted}
        </p>
      </div>
    </article>
  );
}
