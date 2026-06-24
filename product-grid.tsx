import { Store } from "lucide-react";

const products = [
  {
    id: 1,
    title: "Knit Oversized Sweater",
    price: "$34.99",
    vendor: "TrendWear Co.",
    image:
      "https://images.unsplash.com/photo-1621198059871-0d5f9b449233?w=400&h=400&fit=crop&auto=format",
    alt: "White knit sweater on white surface",
  },
  {
    id: 2,
    title: "Casual Outfit Set",
    price: "$58.00",
    vendor: "StyleHaus",
    image:
      "https://images.unsplash.com/photo-1632469188022-b5db09a70fbc?w=400&h=400&fit=crop&auto=format",
    alt: "Shoes, hat and sweater outfit flat lay",
  },
  {
    id: 3,
    title: "Sony Headphones Pro",
    price: "$89.95",
    vendor: "ElectroHub",
    image:
      "https://images.unsplash.com/photo-1515940175183-6798529cb860?w=400&h=400&fit=crop&auto=format",
    alt: "White Sony headphones with black phone case",
  },
  {
    id: 4,
    title: "Men's Accessories Set",
    price: "$45.00",
    vendor: "VogueMan",
    image:
      "https://images.unsplash.com/photo-1761896904104-334cad0f5d3b?w=400&h=400&fit=crop&auto=format",
    alt: "Flat lay of men's accessories and clothing",
  },
];

export function ProductGrid() {
  return (
    <div className="mt-5 px-4">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[15px] font-black text-gray-900 tracking-tight">
          🔥 Hot Selling
        </h3>
        <button
          className="text-[12px] font-semibold"
          style={{ color: "#006A4E" }}
        >
          See All
        </button>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-2 gap-3">
        {products.map((product) => (
          <button
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col text-left active:scale-[0.98] transition-transform"
          >
            {/* Image container */}
            <div className="relative w-full bg-gray-100 aspect-square overflow-hidden">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-cover"
              />
              {/* Cashback badge */}
              <div
                className="absolute top-2 left-2 px-2 py-0.5 rounded-md"
                style={{ backgroundColor: "#F42A41" }}
              >
                <span className="text-white text-[9px] font-extrabold tracking-wide uppercase">
                  10% Cashback
                </span>
              </div>
            </div>

            {/* Card body */}
            <div className="px-3 pt-2.5 pb-3 flex flex-col gap-1 flex-1">
              {/* Product title */}
              <p className="text-[12px] font-semibold text-gray-800 leading-snug line-clamp-2">
                {product.title}
              </p>

              {/* Price */}
              <p
                className="text-[15px] font-black leading-tight"
                style={{ color: "#006A4E" }}
              >
                {product.price}
              </p>

              {/* Vendor */}
              <div className="flex items-center gap-1 mt-auto pt-1.5 border-t border-gray-100">
                <Store
                  className="size-3 shrink-0"
                  style={{ color: "#006A4E" }}
                />
                <span className="text-[10px] text-gray-400 font-medium truncate">
                  {product.vendor}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
