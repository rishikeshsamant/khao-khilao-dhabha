import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Receipt,
  SearchX,
  User,
} from "lucide-react";
import { ORDERS_STORAGE_KEY } from "./Checkout";

export default function OrderConfirmation() {
  const { id } = useParams();

  // Read saved orders from localStorage and locate matching Order ID
  let order = null;
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    const savedOrders = raw ? JSON.parse(raw) : [];
    order = savedOrders.find(
      (entry) => String(entry.id).toUpperCase() === String(id).toUpperCase()
    );
  } catch (error) {
    console.error("Failed to read order from localStorage:", error);
  }

  // Fallback if an unknown Order ID is entered in the URL
  if (!order) {
    return (
      <main className="bg-page min-h-screen py-16 px-4 sm:px-6 flex items-center justify-center">
        <div className="dhaba-card bg-section/70 max-w-lg w-full p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-hero border border-border flex items-center justify-center mx-auto mb-5 text-brand">
            <SearchX className="w-7 h-7" />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            ORDER #{id} NOT FOUND
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-heading mb-3">
            We couldn&apos;t find that order
          </h1>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-7">
            Please double-check your Order ID or place a fresh order from our
            menu.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/menu" className="btn-primary">
              Explore Menu
            </Link>
            <Link to="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const formattedDate = new Date(order.createdAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <main className="bg-page min-h-screen py-10 md:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* 1. CELEBRATION / CONFIRMATION HEADER CARD */}
        <section className="dhaba-card p-6 sm:p-9 text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-veg-bg border border-[#cfe3c8] flex items-center justify-center mx-auto mb-4 text-veg-text">
            <CheckCircle2 className="w-8 h-8" strokeWidth={2} />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-1.5">
            ORDER RECEIVED · DHESI TASTE ON THE WAY
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-heading mb-2.5">
            Thank you, {order.customer.fullName}!
          </h1>
          <p className="text-sm sm:text-[15px] text-muted max-w-xl mx-auto mb-6">
            Our kitchen has received your order and will begin preparing your
            meal fresh to order.
          </p>

          {/* Order ID Badge + Live Status Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2.5 rounded-xl bg-section border border-border">
            <div className="text-left">
              <span className="text-[11px] uppercase tracking-wider text-muted block">
                Order ID
              </span>
              <span className="font-heading font-bold text-base sm:text-lg text-heading">
                #{order.id}
              </span>
            </div>

            <span className="h-7 w-px bg-border hidden sm:inline-block" />

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              <span>{order.status}</span>
            </span>

            <span className="h-7 w-px bg-border hidden sm:inline-block" />

            <span className="text-xs text-muted">{formattedDate}</span>
          </div>
        </section>

        {/* 2. DELIVERY DETAILS & ITEMIZED RECEIPT */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-7">

          {/* Left (5 cols): Customer Delivery & Payment Details */}
          <section className="md:col-span-5 dhaba-card p-6">
            <h2 className="font-heading text-lg font-bold text-heading pb-3 mb-4 border-b border-border">
              Delivery Details
            </h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted">Customer</p>
                  <p className="font-semibold text-heading">
                    {order.customer.fullName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted">Phone Number</p>
                  <p className="font-medium text-heading">
                    +91 {order.customer.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted">Delivery Address</p>
                  <p className="font-medium text-heading leading-relaxed">
                    {order.customer.address}
                  </p>
                  {order.customer.instructions && (
                    <p className="text-xs text-muted mt-1 italic">
                      Note: &ldquo;{order.customer.instructions}&rdquo;
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CreditCard className="w-4 h-4 text-brand mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-muted">Payment Method</p>
                  <p className="font-medium text-heading">
                    {order.paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : "UPI on Delivery"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Right (7 cols): Itemized Receipt */}
          <section className="md:col-span-7 dhaba-card p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-border">
              <h2 className="font-heading text-lg font-bold text-heading flex items-center gap-2">
                <Receipt className="w-4 h-4 text-brand" />
                <span>Itemized Receipt</span>
              </h2>
              <span className="text-xs text-muted">
                {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </div>

            {/* Ordered Items List */}
            <div className="space-y-3 pb-4 mb-4 border-b border-border">
              {order.items.map((item) => (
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

            {/* Bill Summary */}
            <div className="space-y-2.5 text-sm pb-4 mb-4 border-b border-border">
              <div className="flex items-center justify-between text-muted">
                <span>Item Total</span>
                <span className="font-medium text-heading">
                  ₹{order.billing.itemTotal}
                </span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Taxes &amp; Packaging (5%)</span>
                <span className="font-medium text-heading">
                  ₹{order.billing.taxesAndPackaging}
                </span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span>Delivery Fee</span>
                {order.billing.deliveryFee === 0 ? (
                  <span className="font-semibold text-veg-text">FREE</span>
                ) : (
                  <span className="font-medium text-heading">
                    ₹{order.billing.deliveryFee}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-heading text-base font-bold text-heading">
                Total Payable
              </span>
              <span className="font-heading text-2xl font-bold text-heading">
                ₹{order.billing.grandTotal}
              </span>
            </div>
          </section>
        </div>

        {/* 3. BOTTOM ACTION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to={`/track-order?id=${encodeURIComponent(order.id)}`}
            className="btn-primary px-7"
          >
            <span>Track Order #{order.id}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link to="/menu" className="btn-secondary px-7">
            Order More Food
          </Link>
        </div>

      </div>
    </main>
  );
}