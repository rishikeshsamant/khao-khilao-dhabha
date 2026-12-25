import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { ORDERS_STORAGE_KEY } from "./Checkout";

const ORDER_STEPS = [
  {
    key: "Pending",
    title: "Order Pending",
    description: "We received your order and are confirming it with the kitchen.",
    icon: Clock,
  },
  {
    key: "Preparing",
    title: "Preparing on the Tawa",
    description: "Our chefs are cooking your pure-veg dishes fresh to order.",
    icon: ChefHat,
  },
  {
    key: "Delivered",
    title: "Delivered Hot",
    description: "Your meal has arrived at your doorstep. Enjoy your food!",
    icon: PackageCheck,
  },
];

export default function TrackOrder() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedId = searchParams.get("id");

  const [savedOrders, setSavedOrders] = useState([]);
  const [activeOrder, setActiveOrder] = useState(null);

  // Automatically load the requested order (?id=...) OR the most recent order on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const orders = raw ? JSON.parse(raw) : [];
      setSavedOrders(orders);

      if (orders.length === 0) {
        setActiveOrder(null);
        return;
      }

      if (requestedId) {
        const cleanId = requestedId.replace(/^#/, "").trim().toUpperCase();
        const found = orders.find(
          (entry) => String(entry.id).toUpperCase() === cleanId
        );
        // Fall back to latest order (orders[0]) if requestedId isn't found
        setActiveOrder(found || orders[0]);
      } else {
        // Default directly to the most recently placed order
        setActiveOrder(orders[0]);
      }
    } catch (error) {
      console.error("Failed to read orders from localStorage:", error);
    }
  }, [requestedId]);

  // Switch between multiple recent orders on this device
  const handleSelectOrder = (order) => {
    setActiveOrder(order);
    setSearchParams({ id: order.id });
  };

  // Demo helper to preview status transitions (Pending -> Preparing -> Delivered)
  const handleCycleDemoStatus = () => {
    if (!activeOrder) return;
    const statusOrder = ["Pending", "Preparing", "Delivered"];
    const nextStatus =
      statusOrder[
        (statusOrder.indexOf(activeOrder.status) + 1) % statusOrder.length
      ];

    const updatedOrder = { ...activeOrder, status: nextStatus };
    setActiveOrder(updatedOrder);

    try {
      const updatedList = savedOrders.map((entry) =>
        entry.id === updatedOrder.id ? updatedOrder : entry
      );
      setSavedOrders(updatedList);
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updatedList));
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  // EMPTY STATE: No orders placed yet on this device
  if (!activeOrder) {
    return (
      <main className="bg-page min-h-screen py-14 md:py-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="dhaba-card bg-section/70 max-w-lg w-full p-8 sm:p-11 text-center">
          <div className="w-16 h-16 rounded-full bg-hero border border-border flex items-center justify-center mx-auto mb-5 text-brand">
            <ShoppingBag className="w-7 h-7" strokeWidth={1.8} />
          </div>

          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            ORDER TRACKING
          </p>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-heading mb-3">
            No active orders yet
          </h1>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-7">
            You haven&apos;t placed an order from this device yet. Order your
            favourite North Indian meal from our menu and track it live right
            here!
          </p>

          <Link to="/menu" className="btn-primary px-7">
            <span>Browse Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    );
  }

  const activeStepIndex = Math.max(
    0,
    ORDER_STEPS.findIndex((step) => step.key === activeOrder.status)
  );

  const formattedTime = new Date(activeOrder.createdAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <main className="bg-page min-h-screen py-10 md:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* 1. BREADCRUMB & HEADER */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted mb-5">
          <Link to="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-heading font-medium">Track Order</span>
        </nav>

        <header className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-1.5">
              LIVE KITCHEN STATUS
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-heading">
              Your Recent Order
            </h1>
          </div>

          {/* Order Switcher Pills (shown automatically if user has 2+ orders) */}
          {savedOrders.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted mr-1">Recent orders:</span>
              {savedOrders.slice(0, 4).map((ord, idx) => {
                const isSelected = ord.id === activeOrder.id;
                return (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => handleSelectOrder(ord)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-brand text-white border-brand"
                        : "bg-surface text-heading border-border hover:border-brand/50"
                    }`}
                  >
                    #{ord.id} {idx === 0 ? "(Latest)" : ""}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* 2. AUTOMATIC 3-STEP VISUAL PROGRESS TRACKER (Pending -> Preparing -> Delivered) */}
        <section
          aria-label="Order tracking progress"
          className="dhaba-card p-6 sm:p-9 space-y-8"
        >
          {/* Top Order Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted mb-1">
                Placed on {formattedTime}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-heading">
                  #{activeOrder.id}
                </h2>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-veg-bg text-veg-text border border-[#cfe3c8] text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{activeOrder.status}</span>
                </span>
              </div>
            </div>

            {/* Demo button to preview status steps before Django Admin is built */}
            <button
              type="button"
              onClick={handleCycleDemoStatus}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-section hover:bg-hero border border-border text-xs font-semibold text-heading transition-colors cursor-pointer"
              title="Preview next kitchen stage (simulated until Django backend)"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand" />
              <span>Simulate Next Stage</span>
            </button>
          </div>

          {/* 3-Step Visual Progress Stepper */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORDER_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = index <= activeStepIndex;
              const isCurrent = index === activeStepIndex;

              return (
                <div
                  key={step.key}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCurrent
                      ? "bg-[#fff5eb] border-brand shadow-xs"
                      : isCompleted
                      ? "bg-veg-bg/60 border-[#cfe3c8]"
                      : "bg-section/50 border-border opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isCurrent
                          ? "bg-brand text-white"
                          : isCompleted
                          ? "bg-veg-text text-white"
                          : "bg-surface text-muted border border-border"
                      }`}
                    >
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                      Step {index + 1} of 3
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-heading mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom Delivery & Items Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border text-sm">
            <div className="space-y-2">
              <p className="font-heading font-bold text-heading flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand" />
                <span>Delivering to {activeOrder.customer.fullName}</span>
              </p>
              <p className="text-muted leading-relaxed">
                {activeOrder.customer.address}
              </p>
              <p className="text-xs text-muted">
                Phone: +91 {activeOrder.customer.phone} · Payment:{" "}
                <strong className="text-heading">
                  {activeOrder.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "UPI on Delivery"}
                </strong>
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-heading font-bold text-heading">
                Order Items (₹{activeOrder.billing.grandTotal})
              </p>
              <ul className="space-y-1 text-muted">
                {activeOrder.items.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-heading">
                      ₹{item.price * item.quantity}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="pt-2 flex justify-end">
            <Link to="/menu" className="btn-secondary text-sm px-5 py-2.5">
              Order More Food
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}