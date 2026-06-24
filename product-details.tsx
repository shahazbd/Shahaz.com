import { useState } from "react";
import { ArrowLeft, Share2, Star, Store, Heart, ChevronRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

const SIZES = ["38", "39", "40", "41", "42", "43", "44"];

export function ProductDetails() {
  const [selectedSize, setSelectedSize] = useState("41");
  const [wished, setWished] = useState(false);

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-hidden">

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto pb-24">

        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center justify-between">
          <button
            className="size-9 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" style={{ color: "#F42A41" }} strokeWidth={2.5} />
          </button>
          <span className="text-[15px] font-bold text-gray-900">Product Details</span>
          <button
            className="size-9 rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
            aria-label="Share"
          >
            <Share2 className="size-5 text-gray-700" strokeWidth={2} />
          </button>
        </div>

        {/* Product Image */}
        <div className="relative bg-white mx-0">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop&auto=format"
            alt="Red Nike sneaker"
            className="w-full aspect-square object-cover"
          />
          {/* Wishlist button over image */}
          <button
            onClick={() => setWished(!wished)}
            className="absolute top-3 right-3 size-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm active:scale-90 transition-transform"
            aria-label="Add to wishlist"
          >
            <Heart
              className="size-5 transition-colors"
              style={{ color: wished ? "#F42A41" : "#9CA3AF", fill: wished ? "#F42A41" : "none" }}
              strokeWidth={2}
            />
          </button>
          {/* Cashback badge */}
          <div
            className="absolute top-3 left-3 px-2.5 py-1 rounded-lg"
            style={{ backgroundColor: "#F42A41" }}
          >
            <span className="text-white text-[10px] font-extrabold tracking-wide uppercase">10% Cashback</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="bg-white mt-2 px-4 pt-4 pb-5">
          {/* Title */}
          <h1 className="text-[18px] font-black text-gray-900 leading-snug mb-1">
            Nike Air Max 270 React — Triple Red Edition
          </h1>

          {/* Price + Rating row */}
          <div className="flex items-center justify-between mt-2">
            <div>
              <span className="text-[24px] font-black" style={{ color: "#F42A41" }}>$129.99</span>
              <span className="text-[13px] text-gray-400 line-through ml-2">$189.99</span>
              <span
                className="ml-2 text-[11px] font-bold px-1.5 py-0.5 rounded"
                style={{ backgroundColor: "#FFF0F2", color: "#F42A41" }}
              >
                32% OFF
              </span>
            </div>
          </div>

          {/* Star rating */}
          <div className="flex items-center gap-2 mt-2.5">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="size-3.5"
                  style={{
                    color: s <= 4 ? "#006A4E" : "#D1D5DB",
                    fill: s <= 4 ? "#006A4E" : "none",
                  }}
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <span className="text-[12px] font-bold text-gray-700">4.8</span>
            <span className="text-[12px] text-gray-400">(2,341 reviews)</span>
          </div>

          {/* Size selector */}
          <div className="mt-4">
            <p className="text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-2">
              Select Size (EU)
            </p>
            <div className="flex gap-2 flex-wrap">
              {SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className="size-10 rounded-xl text-[13px] font-bold border transition-all active:scale-95"
                    style={{
                      backgroundColor: active ? "#006A4E" : "white",
                      color: active ? "white" : "#374151",
                      borderColor: active ? "#006A4E" : "#E5E7EB",
                    }}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="bg-white mt-2 px-4 py-3 flex items-center justify-between">
          {[
            { icon: Truck, label: "Free Delivery" },
            { icon: ShieldCheck, label: "Safe Payment" },
            { icon: RotateCcw, label: "30-Day Return" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon className="size-4" style={{ color: "#006A4E" }} strokeWidth={1.8} />
              <span className="text-[10px] font-semibold text-gray-500">{label}</span>
            </div>
          ))}
        </div>

        {/* Vendor Profile Card */}
        <div className="bg-white mt-2 mx-0 px-4 py-4">
          <div className="flex items-center gap-3">
            {/* Shop avatar */}
            <div
              className="size-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "#006A4E" }}
            >
              <Store className="size-6 text-white" strokeWidth={1.8} />
            </div>

            {/* Shop info */}
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-black text-gray-900 leading-tight">Nike Official Store</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] text-gray-400">
                  <span className="font-bold text-gray-600">84.2K</span> followers
                </span>
                <span className="text-gray-300">·</span>
                <span className="text-[11px] text-gray-400">
                  <span className="font-bold text-gray-600">98%</span> positive
                </span>
              </div>
            </div>

            {/* Visit Store button */}
            <button
              className="px-3.5 py-1.5 rounded-full text-[12px] font-bold border transition-colors active:opacity-80 shrink-0"
              style={{ borderColor: "#006A4E", color: "#006A4E", backgroundColor: "white" }}
            >
              Visit Store
            </button>
          </div>

          {/* View all products link */}
          <button className="mt-3 w-full flex items-center justify-between py-2.5 border-t border-gray-100">
            <span className="text-[12px] text-gray-500 font-medium">See all products from this vendor</span>
            <ChevronRight className="size-4 text-gray-400" />
          </button>
        </div>

        {/* Description snippet */}
        <div className="bg-white mt-2 px-4 py-4">
          <p className="text-[12px] font-bold text-gray-500 uppercase tracking-wide mb-2">Description</p>
          <p className="text-[13px] text-gray-600 leading-relaxed">
            Engineered for all-day comfort, the Nike Air Max 270 React combines
            the largest Air unit ever with React foam to deliver a lightweight,
            ultra-responsive ride. The Triple Red colorway delivers bold street
            presence.
          </p>
        </div>
      </div>

      {/* ── Fixed action bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3 flex gap-3 z-50"
        style={{ boxShadow: "0 -1px 0 rgba(0,0,0,0.06), 0 -4px 16px rgba(0,0,0,0.07)" }}
      >
        {/* Add to Cart */}
        <button
          className="flex-1 py-3.5 rounded-2xl border-2 text-[14px] font-black transition-colors active:bg-gray-50"
          style={{ borderColor: "#006A4E", color: "#006A4E", backgroundColor: "white" }}
        >
          Add to Cart
        </button>

        {/* Buy Now */}
        <button
          className="flex-1 py-3.5 rounded-2xl text-[14px] font-black text-white transition-opacity active:opacity-80"
          style={{ backgroundColor: "#F42A41" }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
