import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { MENU_ITEMS } from "../data/menuData";
import FoodCard from "../components/FoodCard";

const CATEGORIES = [
  "All",
  "Thalis",
  "Main Course",
  "Breads",
  "Snacks",
  "Beverages",
  "North Indian Meals",
];

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [pureVegOnly, setPureVegOnly] = useState(true);

  // 1. Read ?category= from URL, fallback to "All"
  const categoryParam = searchParams.get("category");
  const activeCategory = CATEGORIES.includes(categoryParam) ? categoryParam : "All";

  // 2. Sync both the pills and dropdown with the URL query param
  const handleCategoryChange = (category) => {
    if (category === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  // 3. Filter by category, search query, and pure veg toggle
  const filteredDishes = MENU_ITEMS.filter((dish) => {
    const matchesCategory =
      activeCategory === "All" || dish.category === activeCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = !pureVegOnly || dish.isVeg !== false;

    return matchesCategory && matchesSearch && matchesVeg;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    // "popular": bestsellers first, then higher rating
    return Number(b.isBestseller) - Number(a.isBestseller) || b.rating - a.rating;
  });

  return (
    <main className="bg-page min-h-screen py-10 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">

        {/* 1. BREADCRUMB NAVIGATION */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-[13px] text-muted mb-5">
          <Link to="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-heading font-medium">Menu</span>
        </nav>

        {/* 2. EXACT FIGMA HEADER */}
        <header className="mb-8">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            FRESH FROM OUR KITCHEN
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-heading leading-tight mb-2.5">
            Explore Our Menu
          </h1>
          <p className="text-muted text-sm sm:text-[15px]">
            Discover your favourite desi dishes. A little comfort in every bite.
          </p>
        </header>

        {/* 3. SEARCH, DROPDOWNS & PURE VEG FILTER BAR */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 mb-5">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for your favourite dish..."
              className="w-full h-11 pl-11 pr-4 rounded-xl bg-surface border border-border text-sm text-heading placeholder:text-muted focus:outline-none focus:border-brand transition-colors"
            />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            {/* Category Dropdown (Synced with Pills & URL) */}
            <select
              aria-label="Select category"
              value={activeCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="h-11 px-4 pr-9 rounded-xl bg-surface border border-border text-sm text-heading focus:outline-none focus:border-brand cursor-pointer min-w-[140px]"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              aria-label="Sort dishes"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 px-4 pr-9 rounded-xl bg-surface border border-border text-sm text-heading focus:outline-none focus:border-brand cursor-pointer min-w-[140px]"
            >
              <option value="popular">Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            {/* Pure Veg Only Checkbox Pill */}
            <label className="h-11 px-4 rounded-xl bg-veg-bg border border-[#cfe3c8] inline-flex items-center gap-2.5 text-sm font-medium text-veg-text cursor-pointer select-none whitespace-nowrap">
              <input
                type="checkbox"
                checked={pureVegOnly}
                onChange={(e) => setPureVegOnly(e.target.checked)}
                className="w-4 h-4 rounded accent-brand cursor-pointer"
              />
              <span>Pure veg only</span>
            </label>
          </div>
        </div>

        {/* 4. INTERACTIVE CATEGORY FILTER PILLS */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="flex flex-wrap items-center gap-2.5 mb-7"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  isActive
                    ? "bg-brand text-white border-brand shadow-xs"
                    : "bg-surface text-heading border-border hover:border-brand/40 hover:bg-orange-50/40"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 5. DISH COUNT LINE */}
        <div className="mb-6">
          <p className="text-xs sm:text-[13px] text-muted">
            {filteredDishes.length} delicious {filteredDishes.length === 1 ? "dish" : "dishes"}
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""} · All made fresh to order
          </p>
        </div>

        {/* 6. RESPONSIVE 1 / 2 / 4-COLUMN DISH GRID */}
        <section aria-label="Full Menu Dishes">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDishes.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}