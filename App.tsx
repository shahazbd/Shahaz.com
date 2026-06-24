import { ProductDetails } from "./components/product-details";
import { ShoppingCart } from "./components/shopping-cart";

export default function App() {
  return (
    <div className="size-full flex flex-col">
      <div className="flex-1 overflow-hidden">
        <ProductDetails />
      </div>
      <div className="flex-1 overflow-hidden border-t-4 border-gray-200">
        <ShoppingCart />
      </div>
    </div>
  );
}