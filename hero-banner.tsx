import { ArrowRight } from "lucide-react";

export function HeroBanner() {
  return (
    <div className="mx-4 mt-3 rounded-2xl overflow-hidden relative">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #006A4E 0%, #00875f 35%, #a01828 70%, #F42A41 100%)",
        }}
      />

      {/* Decorative circles */}
      <div
        className="absolute -top-8 -right-8 size-40 rounded-full opacity-10"
        style={{ background: "#F42A41" }}
      />
      <div
        className="absolute -bottom-10 -left-6 size-32 rounded-full opacity-10"
        style={{ background: "#006A4E" }}
      />
      <div
        className="absolute top-4 right-20 size-16 rounded-full opacity-10"
        style={{ background: "white" }}
      />

      {/* Content */}
      <div className="relative px-5 pt-5 pb-5">
        {/* Eyebrow tag */}
        <span
          className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full mb-3"
          style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "white" }}
        >
          Limited Time Offer
        </span>

        {/* Title */}
        <h2
          className="text-[26px] font-black uppercase leading-none tracking-tight text-white mb-1.5"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.18)" }}
        >
          ELEVATE
          <br />
          YOUR STYLE
        </h2>

        {/* Subtitle */}
        <p
          className="text-[13px] font-medium mb-5 leading-snug"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          Up to <span className="font-extrabold text-white">50% OFF</span> on
          <br />
          Top Clothing Brands
        </p>

        {/* Shop Now button — bottom right */}
        <div className="flex justify-end">
          <button
            className="flex items-center gap-1.5 bg-white rounded-full px-4 py-2 text-sm font-bold shadow-md active:scale-95 transition-transform"
            style={{ color: "#006A4E" }}
          >
            Shop Now
            <ArrowRight className="size-3.5" style={{ color: "#006A4E" }} />
          </button>
        </div>
      </div>
    </div>
  );
}
