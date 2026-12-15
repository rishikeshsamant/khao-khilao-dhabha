import { Link } from "react-router-dom";
import { MENU_ITEMS } from "../data/menuData";
import FoodCard from "../components/FoodCard";

export default function Menu() {
  return (
    <main className="bg-page min-h-screen py-10 md:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">
        
        {/* 1. BREADCRUMB NAVIGATION */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted mb-5">
          <Link to="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-heading font-medium">Menu</span>
        </nav>

        {/* 2. WARM DHABA SECTION HEADER */}
        <header className="mb-10">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            SOMETHING FOR EVERY CRAVING
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-heading leading-tight mb-2.5">
            Explore Our Full Menu
          </h1>
          <p className="text-muted text-sm sm:text-[15px] max-w-xl">
            Discover your favourite desi dishes. A little comfort in every bite, made fresh to order.
          </p>
        </header>

        {/* 3. DISH COUNT BAR */}
        <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
          <p className="text-xs sm:text-[13px] text-muted">
            <span className="font-semibold text-heading">{MENU_ITEMS.length} delicious dishes</span> · All made fresh to order
          </p>
        </div>

        {/* 4. RESPONSIVE 1 / 2 / 4-COLUMN DISH GRID */}
        <section aria-label="Full Menu Dishes">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENU_ITEMS.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}