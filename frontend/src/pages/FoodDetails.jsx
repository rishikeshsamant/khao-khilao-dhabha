import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Minus, Plus, ShoppingBag } from "lucide-react";
import { MENU_ITEMS } from "../data/menuData";

export default function FoodDetails() {
  // 1. Read dynamic ":id" from URL (e.g., /menu/1 -> id = "1")
  const { id } = useParams();

  // 2. Match dish against MENU_ITEMS (String() handles both number and string IDs)
  const dish = MENU_ITEMS.find((item) => String(item.id) === String(id));

  // 3. Interactive - / qty / + selector state
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  // Temporary feedback until CartContext is wired on Day 19–20
  const handleAddClick = () => {
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  // Fallback if dish ID doesn't exist
  if (!dish) {
    return (
      <main className="bg-page min-h-screen py-16 px-4 text-center">
        <div className="max-w-md mx-auto dhaba-card p-8">
          <h1 className="font-heading text-2xl font-bold text-heading mb-2">
            Dish not found
          </h1>
          <p className="text-sm text-muted mb-6">
            This item isn&apos;t on today&apos;s menu.
          </p>
          <Link to="/menu" className="btn-primary">
            Back to Full Menu
          </Link>
        </div>
      </main>
    );
  }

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

              {/* BESTSELLER Tag */}
              {dish.isBestseller && (
                <span className="absolute top-4 left-4 bg-bestseller text-heading text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-md shadow-xs">
                  BESTSELLER
                </span>
              )}

              {/* ★ Rating Pill */}
              <div className="absolute bottom-4 right-4 bg-surface/95 text-heading text-sm font-semibold px-3 py-1.5 rounded-lg shadow-xs flex items-center gap-1.5">
                <span className="text-bestseller">★</span>
                <span>{dish.rating}</span>
              </div>
            </div>

            {/* RIGHT COLUMN: Dish Details & Interactive Quantity Selector */}
            <div className="flex flex-col">
              {/* Pure Veg Badge + Category Shortcut */}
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

              {/* Dish Title */}
              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-heading leading-tight mb-3">
                {dish.name}
              </h1>

              {/* Rating & Prep Time */}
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

              {/* Full Description */}
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                {dish.description}
              </p>

              {/* Price (₹) */}
              <div className="pb-6 mb-6 border-b border-border">
                <p className="text-xs uppercase tracking-wider text-muted mb-1">
                  Price
                </p>
                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-3xl font-bold text-heading">
                    ₹{dish.price}
                  </span>
                  <span className="text-xs text-muted">
                    Freshly prepared to order
                  </span>
                </div>
              </div>

              {/* Interactive - / qty / + Selector & Add Button */}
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
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {addedFeedback
                      ? `Added ${quantity} to Plate!`
                      : `Add to Cart · ₹${dish.price * quantity}`}
                  </span>
                </button>
              </div>
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}