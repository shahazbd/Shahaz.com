import { Truck, ShieldCheck, Store, Wallet } from "lucide-react";

const quickFeatures = [
  { icon: Truck, label: "Free Delivery" },
  { icon: ShieldCheck, label: "Safe Payment" },
  { icon: Store, label: "Top Vendors" },
];

export function WalletWidget() {
  return (
    <div
      className="mx-4 mt-3 rounded-2xl px-4 py-3.5 flex items-center gap-3"
      style={{ backgroundColor: "#FFF0F2" }}
    >
      {/* Wallet Balance */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <Wallet className="size-3.5 shrink-0" style={{ color: "#006A4E" }} />
          <span
            className="text-[11px] font-medium tracking-wide uppercase"
            style={{ color: "#006A4E" }}
          >
            Wallet Balance
          </span>
        </div>
        <p className="text-xl font-bold leading-tight text-gray-900">
          $2,480.<span className="text-sm font-semibold text-gray-400">00</span>
        </p>
      </div>

      {/* Divider */}
      <div className="w-px self-stretch bg-rose-200 shrink-0" />

      {/* Quick Feature Icons */}
      <div className="flex items-center gap-3 shrink-0">
        {quickFeatures.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex flex-col items-center gap-1 group"
            aria-label={label}
          >
            <div
              className="size-9 rounded-xl flex items-center justify-center transition-colors"
              style={{ backgroundColor: "rgba(0,106,78,0.08)" }}
            >
              <Icon
                className="size-4 transition-colors"
                style={{ color: "#006A4E" }}
              />
            </div>
            <span className="text-[9px] font-semibold text-gray-500 leading-tight text-center w-12">
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
