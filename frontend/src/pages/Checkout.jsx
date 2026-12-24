import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  User,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const FREE_DELIVERY_THRESHOLD = 299;
const DELIVERY_CHARGE = 30;
const TAX_RATE = 0.05; // 5% restaurant GST & eco-friendly packaging
export const ORDERS_STORAGE_KEY = "khao_khilao_dhaba_orders";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, totalItems, subtotal, clearCart } = useCart();

  // Controlled delivery form state
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    instructions: "",
    paymentMethod: "cod", // "cod" | "upi"
  });

  const [errors, setErrors] = useState({});
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // 1. EMPTY-CART GUARD (Skipped while redirecting to order confirmation)
  if (cartItems.length === 0 && !isPlacingOrder) {
    return (
      <main className="bg-page min-h-screen py-14 md:py-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="dhaba-card bg-section/70 max-w-lg w-full p-8 sm:p-11 text-center">
          <div className="w-16 h-16 rounded-full bg-hero border border-border flex items-center justify-center mx-auto mb-5 text-brand">
            <ShoppingBag className="w-7 h-7" strokeWidth={1.8} />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            CHECKOUT
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-heading mb-3">
            No items to checkout
          </h1>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-7">
            Your food bag is currently empty. Add your favourite dishes from our
            menu first, then come right back to complete your delivery order.
          </p>

          <Link to="/menu" className="btn-primary px-7">
            <span>Browse Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    );
  }

  // 2. BILL CALCULATIONS (Matching Cart.jsx constants)
  const taxesAndPackaging = Math.round(subtotal * TAX_RATE);
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = qualifiesForFreeDelivery ? 0 : DELIVERY_CHARGE;
  const grandTotal = subtotal + taxesAndPackaging + deliveryFee;

  // 3. FORM INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Strip non-digits and cap at 10 digits for phone input
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear inline error as soon as the user fixes the field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // 4. FORM VALIDATION (Required fields + 10-digit Indian phone format)
  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = "Name must be at least 2 characters.";
    }

    if (!formData.phone) {
      nextErrors.phone = "Please enter your 10-digit Indian mobile number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }

    if (!formData.address.trim()) {
      nextErrors.address = "Please enter your complete delivery address.";
    } else if (formData.address.trim().length < 10) {
      nextErrors.address =
        "Please include house/flat number, street, and landmark.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // 5. SAVE ORDER TO localStorage, CLEAR CART & REDIRECT TO /order-confirmation/:id
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsPlacingOrder(true);

    // Read existing saved orders from localStorage
    let existingOrders = [];
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      existingOrders = raw ? JSON.parse(raw) : [];
    } catch (error) {
      console.error("Failed to read existing orders:", error);
      existingOrders = [];
    }

    // Generate clean Order ID: KKD-1024, KKD-1025, etc.
    const nextOrderNumber = 1024 + existingOrders.length;
    const orderId = `KKD-${nextOrderNumber}`;

    const newOrder = {
      id: orderId,
      status: "Pending",
      createdAt: new Date().toISOString(),
      customer: {
        fullName: formData.fullName.trim(),
        phone: formData.phone,
        address: formData.address.trim(),
        instructions: formData.instructions.trim(),
      },
      paymentMethod: formData.paymentMethod,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      billing: {
        itemTotal: subtotal,
        taxesAndPackaging,
        deliveryFee,
        grandTotal,
      },
    };

    try {
      localStorage.setItem(
        ORDERS_STORAGE_KEY,
        JSON.stringify([newOrder, ...existingOrders])
      );
    } catch (error) {
      console.error("Failed to save order to localStorage:", error);
    }

    clearCart();
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <main className="bg-page min-h-screen py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">

        {/* 1. BREADCRUMB & BACK TO CART LINK */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted">
            <Link to="/" className="hover:text-brand transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/cart" className="hover:text-brand transition-colors">
              Cart
            </Link>
            <span className="mx-2">/</span>
            <span className="text-heading font-medium">Checkout</span>
          </nav>

          <Link
            to="/cart"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Cart</span>
          </Link>
        </div>

        {/* PAGE HEADING */}
        <header className="mb-8">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-1.5">
            ALMOST THERE
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-heading">
            Delivery Details &amp; Checkout
          </h1>
        </header>

        {/* 2. 2-COLUMN CHECKOUT LAYOUT: FORM (LEFT) + ORDER SUMMARY (RIGHT) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* LEFT COLUMN (7 cols): Delivery Details & Payment Method */}
          <div className="lg:col-span-7 space-y-6">

            {/* Card A: Contact & Address Details */}
            <section className="dhaba-card p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-heading pb-4 mb-6 border-b border-border">
                1. Where should we deliver?
              </h2>

              <div className="space-y-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-heading mb-1.5"
                  >
                    Full Name <span className="text-brand">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Aarav Sharma"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full h-11 pl-10 pr-4 rounded-xl bg-surface border text-sm text-heading placeholder:text-muted focus:outline-none transition-colors ${
                        errors.fullName
                          ? "border-red-500 focus:border-red-500"
                          : "border-border focus:border-brand"
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 10-Digit Indian Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-heading mb-1.5"
                  >
                    10-Digit Indian Phone Number <span className="text-brand">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm font-medium text-muted select-none">
                      +91
                    </span>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full h-11 pl-19 pr-4 rounded-xl bg-surface border text-sm text-heading placeholder:text-muted focus:outline-none transition-colors ${
                        errors.phone
                          ? "border-red-500 focus:border-red-500"
                          : "border-border focus:border-brand"
                      }`}
                    />
                  </div>
                  {errors.phone ? (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  ) : (
                    <p className="mt-1 text-[11px] text-muted">
                      Our delivery partner will call this number upon arrival.
                    </p>
                  )}
                </div>

                {/* Full Delivery Address */}
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-semibold text-heading mb-1.5"
                  >
                    Full Delivery Address <span className="text-brand">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-muted absolute left-3.5 top-3.5 pointer-events-none" />
                    <textarea
                      id="address"
                      name="address"
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House / Flat No., Building Name, Street, Sector / Locality, Landmark"
                      aria-invalid={Boolean(errors.address)}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border text-sm text-heading placeholder:text-muted focus:outline-none transition-colors resize-none ${
                        errors.address
                          ? "border-red-500 focus:border-red-500"
                          : "border-border focus:border-brand"
                      }`}
                    />
                  </div>
                  {errors.address && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Delivery Instructions (Optional) */}
                <div>
                  <label
                    htmlFor="instructions"
                    className="block text-sm font-semibold text-heading mb-1.5"
                  >
                    Delivery Instructions{" "}
                    <span className="text-xs font-normal text-muted">(Optional)</span>
                  </label>
                  <input
                    id="instructions"
                    name="instructions"
                    type="text"
                    value={formData.instructions}
                    onChange={handleChange}
                    placeholder="e.g., Leave at main gate, ring doorbell, extra green chutney"
                    className="w-full h-11 px-4 rounded-xl bg-surface border border-border text-sm text-heading placeholder:text-muted focus:outline-none focus:border-brand transition-colors"
                  />
                </div>
              </div>
            </section>

            {/* Card B: Payment Method Display */}
            <section className="dhaba-card p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-heading pb-4 mb-5 border-b border-border">
                2. Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    formData.paymentMethod === "cod"
                      ? "bg-[#fff5eb] border-brand shadow-xs"
                      : "bg-surface border-border hover:border-brand/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                    className="mt-1 accent-brand cursor-pointer"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-heading font-semibold text-sm text-heading">
                      <Banknote className="w-4 h-4 text-brand" />
                      <span>Cash on Delivery</span>
                    </div>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Pay in cash when your hot meal arrives at your doorstep.
                    </p>
                  </div>
                </label>

                <label
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    formData.paymentMethod === "upi"
                      ? "bg-[#fff5eb] border-brand shadow-xs"
                      : "bg-surface border-border hover:border-brand/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleChange}
                    className="mt-1 accent-brand cursor-pointer"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-heading font-semibold text-sm text-heading">
                      <QrCode className="w-4 h-4 text-brand" />
                      <span>UPI on Delivery</span>
                    </div>
                    <p className="text-xs text-muted mt-1 leading-relaxed">
                      Scan &amp; pay via GPay, PhonePe, or Paytm at delivery.
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (5 cols): Read-Only Order Summary Sidebar */}
          <aside aria-label="Order summary" className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="dhaba-card p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border">
                <h2 className="font-heading text-xl font-bold text-heading">
                  Order Summary
                </h2>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-section text-heading border border-border">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="space-y-3.5 max-h-64 overflow-y-auto pr-1 pb-5 mb-5 border-b border-border">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <div className="flex items-start gap-2 min-w-0">
                      <span className="w-3.5 h-3.5 mt-1 border border-veg-text rounded-[2px] flex items-center justify-center shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-veg-text" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-heading truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted">
                          ₹{item.price} × {item.quantity}
                        </p>
                      </div>
                    </div>

                    <span className="font-semibold text-heading shrink-0">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm pb-5 mb-5 border-b border-border">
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
                    <span className="font-medium text-heading">₹{deliveryFee}</span>
                  )}
                </div>

                <div className="flex items-center justify-between text-muted">
                  <span>Payment Mode</span>
                  <span className="font-medium text-heading">
                    {formData.paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : "UPI on Delivery"}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="font-heading text-lg font-bold text-heading block">
                    To Pay
                  </span>
                  <span className="text-[11px] text-muted">
                    Inclusive of all taxes
                  </span>
                </div>
                <span className="font-heading text-2xl sm:text-3xl font-bold text-heading">
                  ₹{grandTotal}
                </span>
              </div>

              <button
                type="submit"
                disabled={isPlacingOrder}
                className="btn-primary w-full justify-center py-3.5 text-base disabled:opacity-60"
              >
                <span>
                  {isPlacingOrder
                    ? "Placing Order..."
                    : `Place Order · ₹${grandTotal}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-center gap-2 text-xs text-muted">
                <ShieldCheck className="w-4 h-4 text-veg-text shrink-0" />
                <span>Freshly cooked after you place your order</span>
              </div>
            </div>
          </aside>
        </form>

      </div>
    </main>
  );
}