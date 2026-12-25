import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

const FREE_DELIVERY_THRESHOLD = 299;
const DELIVERY_CHARGE = 30;
const TAX_RATE = 0.05; // 5% restaurant GST & eco-friendly packaging

export default function Cart() {
  const { cartItems, totalItems, subtotal, clearCart } = useCart();

  // 1. EMPTY CART VIEW (Includes Track Order shortcut when bag is empty)
  if (cartItems.length === 0) {
    return (
      <main className="bg-page min-h-screen py-14 md:py-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="dhaba-card bg-section/70 max-w-lg w-full p-8 sm:p-11 text-center">
          <div className="w-16 h-16 rounded-full bg-hero border border-border flex items-center justify-center mx-auto mb-5 text-brand">
            <ShoppingBag className="w-7 h-7" strokeWidth={1.8} />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            YOUR FOOD BAG
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-heading mb-3">
            Your plate is empty
          </h1>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-7">
            Looks like you haven&apos;t added any dhaba favourites yet. Explore
            our North Indian meals, thalis, and freshly baked breads — or track
            an existing order below.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/menu" className="btn-primary px-7 w-full sm:w-auto justify-center">
              <span>Browse Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link to="/track-order" className="btn-secondary px-6 w-full sm:w-auto justify-center">
              <span>Track Order</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // 2. BILL CALCULATIONS
  const taxesAndPackaging = Math.round(subtotal * TAX_RATE);
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const amountNeededForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotal
  );
  const deliveryFee = qualifiesForFreeDelivery ? 0 : DELIVERY_CHARGE;
  const grandTotal = subtotal + taxesAndPackaging + deliveryFee;

  return (
    <main className="bg-page min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">

        {/* 1. BREADCRUMB & CONTINUE SHOPPING */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted">
            <Link to="/" className="hover:text-brand transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-heading font-medium">Your Cart</span>
          </nav>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Browsing Menu</span>
          </Link>
        </div>

        {/* 2. PAGE HEADING & CLEAR CART ACTION */}
        <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-1.5">
              ORDER REVIEW
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-heading">
              Your Food Bag{" "}
              <span className="text-lg sm:text-xl font-medium text-muted">
                ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface text-xs sm:text-sm font-medium text-muted hover:text-red-600 hover:border-red-300 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Cart</span>
          </button>
        </header>

        {/* 3. 2-COLUMN CART LAYOUT: ITEMS LIST (LEFT) + BILL SUMMARY (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN (7 cols): Free Delivery Progress Banner + CartItem Rows */}
          <section aria-label="Cart items" className="lg:col-span-7 space-y-4">

            {/* Free Delivery Progress Banner */}
            <div
              className={`p-4 rounded-xl border flex items-center gap-3 ${
                qualifiesForFreeDelivery
                  ? "bg-veg-bg border-[#cfe3c8] text-veg-text"
                  : "bg-[#fff5eb] border-[#f4d7b8] text-heading"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                  qualifiesForFreeDelivery
                    ? "bg-veg-text text-white"
                    : "bg-brand text-white"
                }`}
              >
                {qualifiesForFreeDelivery ? (
                  <Sparkles className="w-4 h-4" />
                ) : (
                  <Truck className="w-4 h-4" />
                )}
              </div>

              <p className="text-xs sm:text-sm font-medium">
                {qualifiesForFreeDelivery ? (
                  <>
                    Yay! You unlocked{" "}
                    <span className="font-bold">FREE Delivery</span> on this
                    order.
                  </>
                ) : (
                  <>
                    Add{" "}
                    <span className="font-bold text-brand">
                      ₹{amountNeededForFreeDelivery} more
                    </span>{" "}
                    to unlock <span className="font-bold">FREE Delivery</span>{" "}
                    (orders ₹299+).
                  </>
                )}
              </p>
            </div>

            {/* Cart Items List */}
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          </section>

          {/* RIGHT COLUMN (5 cols): Sticky Bill Details Summary */}
          <aside aria-label="Bill details" className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="dhaba-card p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-heading pb-4 mb-5 border-b border-border">
                Bill Details
              </h2>

              <div className="space-y-3.5 text-sm pb-5 mb-5 border-b border-border">
                <div className="flex items-center justify-between text-muted">
                  <span>Item Total</span>
                  <span className="font-medium text-heading">₹{subtotal}</span>
                </div>

                <div className="flex items-center justify-between text-muted">
                  <span>Taxes &amp; Packaging (5%)</span>
                  <span className="font-medium text-heading">
                    ₹{taxesAndPackaging}
                  </span>
                </div>

                <div className="flex items-center justify-between text-muted">
                  <span>Delivery Fee</span>
                  {qualifiesForFreeDelivery ? (
                    <span className="font-semibold text-veg-text">FREE</span>
                  ) : (
                    <span className="font-medium text-heading">
                      ₹{deliveryFee}
                    </span>
                  )}
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="font-heading text-lg font-bold text-heading block">
                    Grand Total
                  </span>
                  <span className="text-[11px] text-muted">
                    Inclusive of all taxes
                  </span>
                </div>
                <span className="font-heading text-2xl sm:text-3xl font-bold text-heading">
                  ₹{grandTotal}
                </span>
              </div>

              {/* Primary CTA -> Checkout Page */}
              <Link
                to="/checkout"
                className="btn-primary w-full justify-center py-3.5 text-base"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Trust Footnote */}
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-center gap-2 text-xs text-muted">
                <ShieldCheck className="w-4 h-4 text-veg-text shrink-0" />
                <span>100% Pure Vegetarian · Freshly prepared to order</span>
              </div>
            </div>
          </aside>
        </div>

      </div>
    </main>
  );
}