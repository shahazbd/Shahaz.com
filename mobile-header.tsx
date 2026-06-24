import { Search, ShoppingCart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";

export function MobileHeader() {
  return (
    <header className="bg-white w-full px-4 py-3">
      <div className="flex items-center gap-3">
        {/* Profile Picture */}
        <Avatar className="size-10 border-2" style={{ borderColor: '#006A4E' }}>
          <AvatarImage src="" alt="User profile" />
          <AvatarFallback className="bg-gray-100" />
        </Avatar>

        {/* Search Bar */}
        <div className="flex-1 relative">
          <div className="flex items-center gap-2 border rounded-full px-4 py-2 border-gray-300 bg-white">
            <Search className="size-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 outline-none text-sm bg-transparent border-none p-0 placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Shopping Cart with Badge */}
        <div className="relative">
          <button
            className="p-2 rounded-full hover:bg-gray-50 transition-colors"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="size-6" style={{ color: '#006A4E' }} />
          </button>
          <Badge
            className="absolute -top-1 -right-1 size-5 rounded-full p-0 flex items-center justify-center text-[10px] border-none"
            style={{ backgroundColor: '#F42A41', color: 'white' }}
          >
            0
          </Badge>
        </div>
      </div>
    </header>
  );
}
