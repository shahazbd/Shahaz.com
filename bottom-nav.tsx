import { useState } from "react";
import { Home, Store, Play, Bell, User } from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "mall", label: "Mall", icon: Store },
  { id: "live", label: "Live & Video", icon: Play },
  { id: "notifications", label: "Notifications", icon: Bell, badge: 6 },
  { id: "me", label: "Me", icon: User },
];

export function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white flex items-stretch z-50"
      style={{ boxShadow: "0 -1px 0 rgba(0,0,0,0.06), 0 -4px 16px rgba(0,0,0,0.07)" }}
    >
      {navItems.map(({ id, label, icon: Icon, badge }) => {
        const isActive = active === id;

        return (
          <button
            key={id}
            onClick={() => setActive(id)}
            className="flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 relative transition-colors"
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
          >
            {/* Active indicator pill at top */}
            {isActive && (
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full"
                style={{ backgroundColor: "#006A4E" }}
              />
            )}

            {/* Icon + badge wrapper */}
            <div className="relative">
              <Icon
                className="size-5 transition-colors"
                style={{
                  color: isActive ? "#006A4E" : "#9CA3AF",
                  strokeWidth: isActive ? 2.2 : 1.8,
                  fill: id === "home" && isActive ? "#006A4E" : "none",
                }}
              />

              {/* Notification badge */}
              {badge && (
                <span
                  className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center text-white font-bold leading-none"
                  style={{ fontSize: "9px", backgroundColor: "#F42A41" }}
                >
                  {badge}
                </span>
              )}
            </div>

            {/* Label */}
            <span
              className="text-[9.5px] font-semibold leading-tight text-center max-w-[52px] transition-colors"
              style={{ color: isActive ? "#006A4E" : "#9CA3AF" }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
