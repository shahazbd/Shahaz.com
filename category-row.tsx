import { Shirt, Sparkles, Cpu, FlaskConical, Zap } from "lucide-react";

const categories = [
  {
    label: "Men",
    icon: Shirt,
    bg: "linear-gradient(145deg, #00c6a7 0%, #009e87 100%)",
    iconColor: "white",
    ring: "rgba(0,198,167,0.25)",
    shine: "rgba(255,255,255,0.30)",
  },
  {
    label: "Women",
    icon: Sparkles,
    bg: "linear-gradient(145deg, #ff8c42 0%, #f96b12 100%)",
    iconColor: "white",
    ring: "rgba(255,140,66,0.25)",
    shine: "rgba(255,255,255,0.28)",
  },
  {
    label: "Electronics",
    icon: Cpu,
    bg: "linear-gradient(145deg, #ff6a88 0%, #F42A41 100%)",
    iconColor: "white",
    ring: "rgba(244,42,65,0.25)",
    shine: "rgba(255,255,255,0.25)",
  },
  {
    label: "Beauty",
    icon: FlaskConical,
    bg: "linear-gradient(145deg, #fff0f2 0%, #ffe0e4 100%)",
    iconColor: "#F42A41",
    ring: "rgba(244,42,65,0.18)",
    shine: "rgba(255,255,255,0.60)",
    border: "#F42A41",
  },
  {
    label: "Flash Sale",
    icon: Zap,
    bg: "linear-gradient(145deg, #00a86b 0%, #006A4E 100%)",
    iconColor: "#FFD700",
    ring: "rgba(0,106,78,0.25)",
    shine: "rgba(255,255,255,0.22)",
  },
];

export function CategoryRow() {
  return (
    <div className="mt-4 px-4">
      <div className="flex items-start gap-4 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(({ label, icon: Icon, bg, iconColor, ring, shine, border }) => (
          <button
            key={label}
            className="flex flex-col items-center gap-2 shrink-0 active:scale-95 transition-transform"
            aria-label={label}
          >
            {/* Circle */}
            <div
              className="size-16 rounded-full flex items-center justify-center relative overflow-hidden shadow-md"
              style={{
                background: bg,
                boxShadow: `0 4px 14px ${ring}, 0 1px 3px rgba(0,0,0,0.10)`,
                border: border ? `2px solid ${border}` : "none",
              }}
            >
              {/* Glossy top shine */}
              <div
                className="absolute top-0 left-0 right-0 h-1/2 rounded-t-full"
                style={{
                  background: `linear-gradient(180deg, ${shine} 0%, transparent 100%)`,
                }}
              />
              <Icon
                className="size-7 relative z-10 drop-shadow-sm"
                style={{ color: iconColor, strokeWidth: 1.8 }}
              />
            </div>

            {/* Label */}
            <span className="text-[11px] font-bold text-gray-800 leading-tight text-center w-16">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
