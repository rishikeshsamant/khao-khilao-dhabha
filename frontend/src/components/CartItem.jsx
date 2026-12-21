import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  const itemSubtotal = item.price * item.quantity;

  return (
    <div className="dhaba-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      {/* 1. DISH THUMBNAIL (Clickable to /menu/:id) */}
      <Link
        to={`/menu/${item.id}`}
        className="w-full sm:w-24 h-36 sm:h-24 rounded-xl overflow-hidden bg-section border border-border shrink-0 block"
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* 2. PURE VEG ICON, DISH NAME & UNIT PRICE */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="w-3.5 h-3.5 border border-veg-text rounded-[2px] flex items-center justify-center shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-veg-text" />
          </span>
          <span className="text-[11px] font-medium text-muted">Pure Veg</span>
        </div>

        <Link to={`/menu/${item.id}`} className="inline-block">
          <h3 className="font-heading font-semibold text-base sm:text-lg text-heading hover:text-brand transition-colors truncate">
            {item.name}
          </h3>
        </Link>

        <p className="text-xs sm:text-sm text-muted mt-0.5">
          ₹{item.price} <span className="text-xs">per item</span>
        </p>
      </div>

      {/* 3. - / + CONTROLS, ITEM SUBTOTAL & REMOVE BUTTON */}
      <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
        {/* - / qty / + Stepper */}
        <div
          role="group"
          aria-label={`Adjust quantity for ${item.name}`}
          className="inline-flex items-center rounded-lg border border-border bg-section/60 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => decreaseQty(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="w-8 h-8 flex items-center justify-center text-heading hover:bg-surface transition-colors cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={2.5} />
          </button>

          <span className="w-9 text-center font-heading text-sm font-bold text-heading select-none">
            {item.quantity}
          </span>

          <button
            type="button"
            onClick={() => increaseQty(item.id)}
            aria-label={`Increase quantity of ${item.name}`}
            className="w-8 h-8 flex items-center justify-center text-heading hover:bg-surface transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
          </button>
        </div>

        {/* Item Subtotal */}
        <div className="text-right min-w-[68px]">
          <p className="font-heading font-bold text-base sm:text-lg text-heading">
            ₹{itemSubtotal}
          </p>
        </div>

        {/* Remove Button */}
        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remove ${item.name} from cart`}
          title="Remove item"
          className="p-2 rounded-lg text-muted hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}