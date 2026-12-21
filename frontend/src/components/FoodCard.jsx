import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function FoodCard({ dish }) {
  const { cartItems, addToCart, increaseQty, decreaseQty } = useCart();

  // Check if this dish is already inside the global cart
  const cartItem = cartItems.find(
    (item) => String(item.id) === String(dish.id)
  );

  return (
    <div className="dhaba-card flex flex-col">
      {/* 1. TOP IMAGE CONTAINER (1.5:1 Ratio) — Clickable to /menu/:id */}
      <Link
        to={`/menu/${dish.id}`}
        className="group relative aspect-[3/2] w-full overflow-hidden bg-section block"
      >
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Conditional BESTSELLER Badge */}
        {dish.isBestseller && (
          <span className="absolute top-3 left-3 bg-bestseller text-heading text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-xs">
            BESTSELLER
          </span>
        )}

        {/* Floating Rating Pill */}
        <div className="absolute bottom-3 right-3 bg-surface/95 text-heading text-xs font-semibold px-2.5 py-1 rounded-lg shadow-xs flex items-center gap-1">
          <span className="text-bestseller">★</span>
          <span>{dish.rating}</span>
        </div>
      </Link>

      {/* 2. BOTTOM CONTENT AREA */}
      <div className="p-5 flex flex-col flex-1">
        {/* Pure Veg Square-Dot Symbol */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="w-3.5 h-3.5 border border-veg-text rounded-[2px] flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-veg-text" />
          </span>
          <span className="text-xs text-muted font-medium">Pure Veg</span>
        </div>

        {/* Dish Title (Clickable to /menu/:id) & Description */}
        <Link to={`/menu/${dish.id}`} className="block mb-1">
          <h3 className="font-heading font-semibold text-lg text-heading hover:text-brand transition-colors">
            {dish.name}
          </h3>
        </Link>
        <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
          {dish.description}
        </p>

        {/* Bottom Price & ADD + / Inline Stepper Row */}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="font-heading font-bold text-lg text-heading">
            ₹{dish.price}
          </span>

          {cartItem ? (
            <div className="inline-flex items-center rounded-lg bg-brand text-white overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => decreaseQty(dish.id)}
                aria-label={`Decrease quantity of ${dish.name}`}
                className="px-2.5 py-2 hover:bg-brand-hover transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
              <span className="px-2.5 text-xs font-bold select-none">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                onClick={() => increaseQty(dish.id)}
                aria-label={`Increase quantity of ${dish.name}`}
                className="px-2.5 py-2 hover:bg-brand-hover transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(dish, 1)}
              className="bg-[#fff5eb] hover:bg-brand text-brand hover:text-white border border-[#f3d4bc] font-semibold text-xs tracking-wide px-4 py-2 rounded-lg transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>ADD</span>
              <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}