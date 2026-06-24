import { useState } from "react";
import { ArrowLeft, Store, Minus, Plus, Trash2 } from "lucide-react";

interface CartItem {
  id: number;
  title: string;
  size: string;
  color: string;
  price: number;
  qty: number;
  image: string;
  alt: string;
  checked: boolean;
}

interface VendorGroup {
  vendor: string;
  items: CartItem[];
}

const initialGroups: VendorGroup[] = [
  {
    vendor: "Nike Official Store",
    items: [
      {
        id: 1,
        title: "Nike Air Max 270 React — Triple Red",
        size: "EU 41",
        color: "Red",
        price: 129.99,
        qty: 1,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop&auto=format",
        alt: "Red Nike sneaker",
        checked: true,
      },
    ],
  },
  {
    vendor: "Adidas Street Hub",
    items: [
      {
        id: 2,
        title: "Adidas Originals Classic Hoodie",
        size: "L",
        color: "Sky Blue",
        price: 74.95,
        qty: 1,
        image: "https://images.unsplash.com/photo-1772110549579-6608e5503fa2?w=300&h=300&fit=crop&auto=format",
        alt: "Adidas logo on light blue garment",
        checked: true,
      },
    ],
  },
];

export function ShoppingCart() {
  const [groups, setGroups] = useState<VendorGroup[]>(initialGroups);
  const [selectAll, setSelectAll] = useState(true);

  const allItems = groups.flatMap((g) => g.items);

  const setQty = (id: number, delta: number) => {
    setGroups((prev) =>
      prev.map((g) => ({
        ...g,
        items: g.items.map((item) =>
          item.id === id
            ? { ...item, qty: Math.max(1, item.qty + delta) }
            : item
        ),
      }))
    );
  };

  const removeItem = (id: number) => {
    setGroups((prev) =>
      prev
        .map((g) => ({ ...g, items: g.items.filter((i) => i.id !== id) }))
        .filter((g) => g.items.length > 0)
    );
  };

  const toggleItem = (id: number) => {
    setGroups((prev) =>
      prev.map((g) => ({
        ...g,
        items: g.items.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item
        ),
      }))
    );
    const updated = allItems.map((i) =>
      i.id === id ? { ...i, checked: !i.checked } : i
    );
    setSelectAll(updated.every((i) => i.checked));
  };

  const toggleAll = () => {
    const next = !selectAll;
    setSelectAll(next);
    setGroups((prev) =>
      prev.map((g) => ({
        ...g,
        items: g.items.map((i) => ({ ...i, checked: next })),
      }))
    );
  };

  const checkedItems = allItems.filter((i) => i.checked);
  const total = checkedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = allItems.length;

  return (
    <div className="size-full bg-gray-50 flex flex-col overflow-hidden">

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto pb-24">

        {/* Header */}
        <div className="bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-10">
          <button
            className="size-9 rounded-full flex items-center justify-center active:bg-gray-100"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" style={{ color: "#F42A41" }} strokeWidth={2.5} />
          </button>
          <span className="text-[15px] font-black text-gray-900">
            Shopping Cart ({itemCount})
          </span>
          <div className="size-9" />
        </div>

        {/* Vendor groups */}
        <div className="mt-2 flex flex-col gap-3 px-4">
          {groups.map((group) => (
            <div key={group.vendor} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">

              {/* Vendor header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                <Store className="size-4 shrink-0" style={{ color: "#006A4E" }} strokeWidth={2} />
                <span className="text-[13px] font-black text-gray-800">{group.vendor}</span>
              </div>

              {/* Items */}
              <div className="divide-y divide-gray-100">
                {group.items.map((item) => (
                  <div key={item.id} className="flex gap-3 px-4 py-3.5 items-start">
                    {/* Checkbox */}
                    <div className="pt-1 shrink-0">
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="size-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0"
                        style={{
                          borderColor: item.checked ? "#006A4E" : "#D1D5DB",
                          backgroundColor: item.checked ? "#006A4E" : "white",
                        }}
                        aria-label={`Select ${item.title}`}
                      >
                        {item.checked && (
                          <svg viewBox="0 0 10 8" className="size-2.5" fill="none">
                            <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    </div>

                    {/* Thumbnail */}
                    <div className="size-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <p className="text-[12px] font-bold text-gray-800 leading-snug line-clamp-2">
                        {item.title}
                      </p>
                      <div className="flex gap-2">
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "#F0FDF4", color: "#006A4E" }}
                        >
                          {item.size}
                        </span>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: "#FFF0F2", color: "#F42A41" }}
                        >
                          {item.color}
                        </span>
                      </div>

                      {/* Price + qty */}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[16px] font-black" style={{ color: "#F42A41" }}>
                          ${(item.price * item.qty).toFixed(2)}
                        </span>

                        <div className="flex items-center gap-1">
                          {/* Delete when qty = 1 */}
                          <button
                            onClick={() => item.qty === 1 ? removeItem(item.id) : setQty(item.id, -1)}
                            className="size-7 rounded-full border border-gray-200 flex items-center justify-center active:bg-gray-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            {item.qty === 1
                              ? <Trash2 className="size-3.5" style={{ color: "#F42A41" }} />
                              : <Minus className="size-3.5 text-gray-600" />
                            }
                          </button>
                          <span className="w-6 text-center text-[13px] font-bold text-gray-900">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => setQty(item.id, 1)}
                            className="size-7 rounded-full flex items-center justify-center active:opacity-80 transition-colors"
                            style={{ backgroundColor: "#006A4E" }}
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Promo code row */}
        <div className="mx-4 mt-3 bg-white rounded-2xl px-4 py-3.5 flex items-center justify-between border border-dashed border-gray-200">
          <span className="text-[12px] text-gray-400 font-medium">Have a promo code?</span>
          <button className="text-[12px] font-bold" style={{ color: "#006A4E" }}>Apply</button>
        </div>
      </div>

      {/* ── Sticky checkout bar ── */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white px-4 py-3 z-50"
        style={{ boxShadow: "0 -1px 0 rgba(0,0,0,0.06), 0 -4px 16px rgba(0,0,0,0.08)" }}
      >
        <div className="flex items-center gap-3">
          {/* Select All */}
          <button
            onClick={toggleAll}
            className="flex items-center gap-2 shrink-0"
            aria-label="Select all items"
          >
            <div
              className="size-5 rounded-full border-2 flex items-center justify-center transition-colors"
              style={{
                borderColor: selectAll ? "#006A4E" : "#D1D5DB",
                backgroundColor: selectAll ? "#006A4E" : "white",
              }}
            >
              {selectAll && (
                <svg viewBox="0 0 10 8" className="size-2.5" fill="none">
                  <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span className="text-[12px] font-semibold text-gray-600">All</span>
          </button>

          {/* Total */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-gray-400 font-medium leading-none mb-0.5">Total</p>
            <p className="text-[20px] font-black text-gray-900 leading-tight">
              ${total.toFixed(2)}
            </p>
          </div>

          {/* Checkout button */}
          <button
            className="px-6 py-3.5 rounded-2xl text-[14px] font-black text-white active:opacity-80 transition-opacity shrink-0"
            style={{ backgroundColor: "#F42A41" }}
          >
            Check Out ({checkedItems.length})
          </button>
        </div>
      </div>
    </div>
  );
}
