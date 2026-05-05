import type { JerseyVisualVariant } from "@/types/product";

const base =
  "absolute inset-0 transition duration-500 group-hover:brightness-110";

export function JerseyMockVisual({
  variant,
}: {
  variant: JerseyVisualVariant;
}) {
  switch (variant) {
    case "yellow_circuit":
      return (
        <div className={`${base} bg-gradient-to-br from-[#FDFD33]/90 via-[#D4AF37] to-[#b8860b]`}>
          <div
            className="absolute inset-0 opacity-40 mix-blend-multiply"
            style={{
              backgroundImage: `repeating-linear-gradient(
                90deg,
                transparent,
                transparent 7px,
                rgba(0,0,0,0.12) 7px,
                rgba(0,0,0,0.12) 8px
              ),
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 7px,
                rgba(0,0,0,0.1) 7px,
                rgba(0,0,0,0.1) 8px
              )`,
            }}
          />
          <div className="absolute inset-x-0 top-[18%] h-[8%] bg-black/10" />
        </div>
      );
    case "blue_organic":
      return (
        <div
          className={`${base} bg-gradient-to-br from-[#001A33] via-[#0a2744] to-[#001019]`}
        >
          <div className="absolute -left-1/4 top-0 h-full w-[80%] rounded-full bg-[radial-gradient(circle_at_center,rgba(20,198,93,0.25)_0%,transparent_55%)] blur-2xl" />
          <div className="absolute right-0 bottom-0 h-3/4 w-3/4 rounded-full bg-[radial-gradient(circle_at_center,rgba(253,253,51,0.08)_0%,transparent_50%)] blur-3xl" />
          <div className="absolute inset-0 opacity-30 mix-blend-screen">
            <div className="absolute left-[10%] top-[20%] h-[40%] w-[50%] rotate-12 rounded-full border border-white/10" />
            <div className="absolute right-[5%] bottom-[15%] h-[35%] w-[45%] -rotate-6 rounded-full border border-[#14C65D]/20" />
          </div>
        </div>
      );
    case "fusion_split":
      return (
        <div className={`${base} flex`}>
          <div className="relative h-full w-1/2 bg-gradient-to-b from-[#14C65D] to-[#006b3c]">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgba(0,0,0,0.15) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.12) 50%, rgba(0,0,0,0.12) 75%, transparent 75%)",
                backgroundSize: "12px 12px",
              }}
            />
          </div>
          <div className="relative h-full w-1/2 bg-gradient-to-br from-[#FDFD33] to-[#D4AF37]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.08))]" />
          </div>
        </div>
      );
    case "fusion_front":
      return (
        <div
          className={`${base} bg-gradient-to-b from-[#14C65D] via-[#0a5c36] to-[#001A33]`}
        >
          <div className="absolute inset-x-[12%] top-[12%] bottom-[28%] rounded-lg bg-gradient-to-b from-[#FDFD33]/85 to-[#D4AF37]/90 shadow-inner shadow-black/20" />
          <div className="absolute inset-x-0 bottom-0 h-[32%] bg-[#001A33]/90" />
          <div className="absolute left-1/2 top-[22%] h-[18%] w-[22%] -translate-x-1/2 rounded-full border-2 border-[#D4AF37]/50 bg-[#001A33]/40" />
        </div>
      );
    case "fusion_yellow_core":
      return (
        <div
          className={`${base} bg-gradient-to-br from-[#14C65D] via-[#0b7a45] to-[#001A33]`}
        >
          <div className="absolute inset-y-[18%] inset-x-[18%] rounded-md bg-gradient-to-r from-[#14C65D] via-[#FDFD33] to-[#14C65D] shadow-[inset_0_0_24px_rgba(0,0,0,0.25)]" />
          <div className="absolute inset-x-[28%] top-[20%] bottom-[55%] rounded-sm bg-[#001A33]/85" />
        </div>
      );
    default:
      return (
        <div className={`${base} bg-gradient-to-br from-slate-700 to-slate-900`} />
      );
  }
}
