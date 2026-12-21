import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Clock,
  Minus,
  Plus,
  SearchX,
  ShoppingBag,
} from "lucide-react";
import { MENU_ITEMS } from "../data/menuData";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";

export default function FoodDetails() {
  const { id } = useParams();
  const { cartItems, addToCart } = useCart();

  const dish = MENU_ITEMS.find((item) => String(item.id) === String(id));

  // Check if dish is already in cart so we can display a helpful note
  const existingCartItem = dish
    ? cartItems.find((item) => String(item.id) === String(dish.id))
    : null;

  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAddedFeedback(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  // Wired directly to global CartContext
  const handleAddClick = () => {
    addToCart(dish, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  if (!dish) {
    return (
      <main className="bg-page min-h-screen py-16 px-4 sm:px-6 flex items-center justify-center">
        <div className="dhaba-card bg-section/70 max-w-lg w-full p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-hero border border-border flex items-center justify-center mx-auto mb-5 text-brand">
            <SearchX className="w-7 h-7" />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            ITEM # {id} NOT FOUND
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-heading mb-3">
            Dish not found
          </h1>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-7">
            Looks like this dish isn&apos;t on our menu or the link has expired.
            Explore our freshly prepared thalis, curries, and breads instead.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/menu" className="btn-primary">
              Explore Full Menu
            </Link>
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const relatedDishes = MENU_ITEMS.filter(
    (item) =>
      item.category === dish.category && String(item.id) !== String(dish.id)
  ).slice(0, 3);

  return (
    <main className="bg-page min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">

        {/* 1. BREADCRUMB & BACK LINK */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted">
            <Link to="/" className="hover:text-brand transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/menu" className="hover:text-brand transition-colors">
              Menu
            </Link>
            <span className="mx-2">/</span>
            <span className="text-heading font-medium">{dish.name}</span>
          </nav>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </Link>
        </div>

        {/* 2. MAIN 2-COLUMN DISH DETAILS CARD */}
        <section className="dhaba-card p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            {/* LEFT COLUMN: Large Dish Photo + Badges */}
            <div className="relative rounded-2xl overflow-hidden bg-section aspect-[4/3] border border-border">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover"
              />

              {dish.isBestseller && (
                <span className="absolute top-4 left-4 bg-bestseller text-heading text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-md shadow-xs">
                  BESTSELLER
                </span>
              )}

              <div className="absolute bottom-4 right-4 bg-surface/95 text-heading text-sm font-semibold px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-1.5">
                <span className="text-bestseller">★</span>
                <span>{dish.rating}</span>
              </div>
            </div>

            {/* RIGHT COLUMN: Dish Details & Interactive Quantity Selector */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-veg-bg border border-[#cfe3c8] text-xs font-semibold text-veg-text">
                  <span className="w-3.5 h-3.5 border border-veg-text rounded-[2px] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-veg-text" />
                  </span>
                  <span>Pure Veg</span>
                </span>

                <Link
                  to={`/menu?category=${encodeURIComponent(dish.category)}`}
                  className="text-xs font-semibold uppercase tracking-wider text-brand hover:underline"
                >
                  {dish.category}
                </Link>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-heading leading-tight mb-3">
                {dish.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-5">
                <span className="inline-flex items-center gap-1 font-semibold text-heading">
                  <span className="text-bestseller">★</span>
                  <span>{dish.rating}</span>
                </span>
                {dish.prepTime && (
                  <>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-brand" />
                      <span>{dish.prepTime}</span>
                    </span>
                  </>
                )}
              </div>

              <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                {dish.description}
              </p>

              {/* Price (₹) */}
              <div className="pb-6 mb-6 border-b border-border">
                <p className="text-xs uppercase tracking-wider text-muted mb-1">
                  Price
                </p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-heading text-3xl font-bold text-heading">
                    ₹{dish.price}
                  </span>
                  <span className="text-xs text-muted">
                    Freshly prepared to order
                  </span>
                </div>
              </div>

              {/* Interactive - / qty / + Selector & Add to Cart Button */}
              <div className="flex flex-wrap items-center gap-4">
                <div
                  role="group"
                  aria-label="Select quantity"
                  className="inline-flex items-center h-12 rounded-xl border border-border bg-section/60 px-1.5"
                >
                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-heading hover:bg-surface disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span className="w-11 text-center font-heading font-bold text-base text-heading select-none">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncrease}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-heading hover:bg-surface transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddClick}
                  className="btn-primary h-12 px-7 text-base flex-1 sm:flex-initial"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added {quantity} to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart · ₹{dish.price * quantity}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Live Cart Status Hint */}
              {existingCartItem && (
                <p className="mt-3 text-xs text-muted">
                  Already in your bag:{" "}
                  <span className="font-semibold text-heading">
                    {existingCartItem.quantity}{" "}
                    {existingCartItem.quantity === 1 ? "plate" : "plates"}
                  </span>{" "}
                  ·{" "}
                  <Link
                    to="/cart"
                    className="text-brand font-semibold hover:underline"
                  >
                    View Cart →
                  </Link>
                </p>
              )}
            </div>

          </div>
        </section>

        {/* 3. "YOU MAY ALSO LIKE" SECTION */}
        {relatedDishes.length > 0 && (
          <section aria-label="You May Also Like" className="mt-14 md:mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-1.5">
                  MORE IN {dish.category}
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-heading">
                  You May Also Like
                </h2>
              </div>

              <Link
                to={`/menu?category=${encodeURIComponent(dish.category)}`}
                className="text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
              >
                View all {dish.category} →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedDishes.map((relatedDish) => (
                <FoodCard key={relatedDish.id} dish={relatedDish} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  );
}