import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShoppingBag,
  Leaf,
  Flame,
  Heart,
  ConciergeBell,
  Clock,
} from "lucide-react";
import punjabiThaliImg from "../assets/punjabi-thali.png";
import { CATEGORIES } from "../data/categories";
import CategoryCircle from "../components/CategoryCircle";
import { MENU_ITEMS } from "../data/menuData";
import FoodCard from "../components/FoodCard";
import { REVIEWS } from "../data/reviews";

const VALUE_PILLARS = [
  {
    icon: ConciergeBell,
    title: "Desi recipes, asli taste",
    description: "Tradition in every bite",
  },
  {
    icon: Leaf,
    title: "Fresh, every single day",
    description: "Quality you can taste",
  },
  {
    icon: ShoppingBag,
    title: "Good food. Great prices.",
    description: "Happiness, made affordable",
  },
  {
    icon: Clock,
    title: "Hot food, at your door",
    description: "Delivered with care",
  },
];

export default function Home() {
  return (
    <main>
      {/* 1. HERO SECTION CONTAINER */}
      <section className="bg-hero py-14 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN (6 of 12 columns on desktop) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            
            {/* PILL BADGE */}
            <div className="inline-flex items-center gap-2 bg-[#fff0d4] px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-heading/80">
                A LITTLE PUNJAB, ON YOUR PLATE
              </span>
            </div>

            {/* DISPLAY HEADLINE & SUBTITLE */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-heading leading-[1.12] tracking-tight mb-5">
              Authentic Desi <br />
              Flavours, <br />
              <span className="text-brand">Served Fresh.</span>
            </h1>

            <p className="text-muted text-base sm:text-[17px] leading-relaxed max-w-[460px] mb-8">
              From delicious thalis to mouth-watering curries, enjoy the taste of a
              traditional dhaba from the comfort of your home.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <Link to="/menu" className="btn-primary">
                Explore Menu <ArrowRight className="w-4 h-4" />
              </Link>

              <Link to="/menu" className="btn-secondary">
                <ShoppingBag className="w-4 h-4 text-heading" /> Order Now
              </Link>
            </div>

            {/* 3 TRUST BADGES */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-[13px] font-medium text-muted">
              <div className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-brand/80" />
                <span>Freshly Prepared</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-brand/80" />
                <span>Authentic Taste</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-brand/80" />
                <span>Made With Love</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Circular Hero Visual & Floating Cards */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative">
              
              {/* Outer Dashed Decorative Ring */}
              <div className="w-[310px] h-[310px] sm:w-[440px] sm:h-[440px] rounded-full border-2 border-dashed border-[#e7cda3] p-3.5 sm:p-5 flex items-center justify-center">
                
                {/* Inner Circular Photo */}
                <div className="w-full h-full rounded-full overflow-hidden shadow-lg bg-section">
                  <img
                    src={punjabiThaliImg}
                    alt="Punjabi Special Thali"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

              </div>

              {/* Top-Right Floating Card: 100% Pure Vegetarian */}
              <div className="absolute top-5 right-0 sm:top-7 sm:-right-3 z-10 bg-surface px-4 py-2.5 rounded-xl shadow-md border border-border flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-veg-text inline-block"></span>
                <span className="text-xs sm:text-[13px] font-semibold text-heading">
                  100% Pure Vegetarian
                </span>
              </div>

              {/* Bottom-Left Floating Card: 4.8 Rating */}
              <div className="absolute bottom-3 left-0 sm:bottom-5 sm:-left-4 z-10 bg-surface p-3 sm:px-4 sm:py-3 rounded-2xl shadow-md border border-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#fff3db] flex items-center justify-center text-heading text-base shrink-0">
                  ★
                </div>
                <div>
                  <div className="flex items-center gap-1.5 leading-none">
                    <span className="font-heading font-bold text-sm text-heading">4.8</span>
                    <span className="text-bestseller text-xs tracking-tight">★★★★★</span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-muted mt-1">
                    Loved by 1,200+ foodies
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. 4-PILLAR VALUE PROPOSITION STRIP */}
      <section className="bg-surface border-y border-border py-11 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUE_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div key={pillar.title} className="flex items-center gap-4">
                <IconComponent
                  className="w-7 h-7 text-brand shrink-0"
                  strokeWidth={1.75}
                />
                <div>
                  <h2 className="font-heading font-semibold text-heading text-[15px] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="text-[13px] text-muted mt-0.5 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CIRCULAR CATEGORY SHORTCUTS */}
      <section className="bg-page py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
                SOMETHING FOR EVERY CRAVING
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-heading leading-tight">
                What are you craving today?
              </h2>
            </div>

            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover transition-colors self-start sm:self-auto"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 6-Column Category Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
            {CATEGORIES.map((category) => (
              <CategoryCircle
                key={category.id}
                name={category.name}
                image={category.image}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4. OUR CUSTOMER FAVOURITES */}
      <section className="bg-section py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
                TRIED, TASTED & LOVED
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-heading leading-tight">
                Our Customer Favourites
              </h2>
              <p className="text-muted text-sm sm:text-[15px] mt-1.5">
                The dishes that keep our guests coming back for more.
              </p>
            </div>

            <Link to="/menu" className="btn-secondary self-start sm:self-auto">
              View Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 4-Column Responsive Dish Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENU_ITEMS.slice(0, 4).map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>

        </div>
      </section>

      {/* 5. OUR STORY SECTION */}
      <section className="bg-page py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Restaurant Photo + Floating Golden Badge */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] bg-section">
              <img
                src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/cc/ce/a8/dhaba-by-claridges.jpg?w=900&h=-1&s=1"
                alt="Khao Khilao Dhaba Interior"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Overlapping Golden Badge */}
            <div className="absolute -bottom-5 right-4 sm:right-6 bg-bestseller text-heading px-5 py-4 rounded-2xl shadow-md max-w-[230px]">
              <p className="font-heading font-bold text-sm leading-snug">
                Good food. <br />
                Even better memories.
              </p>
            </div>
          </div>

          {/* Right Column: Story Copy & CTA */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2.5">
              OUR STORY
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-heading leading-tight mb-5">
              A Little Taste of Home
            </h2>
            <p className="text-muted text-[15px] leading-relaxed mb-4">
              At Khao Khilao Dhaba, we believe the best meals are the ones that
              feel like home. Our recipes are rooted in the bustling dhabas of
              North India—slow-cooked, generously spiced, and always served with
              love.
            </p>
            <p className="text-muted text-[15px] leading-relaxed mb-8">
              From our kitchen to your table, it’s more than just food. It’s a
              little piece of our heart.
            </p>

            <Link to="/about" className="btn-secondary">
              Get to Know Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS SECTION */}
      <section className="bg-surface border-t border-border py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          
          {/* Centered Section Header */}
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
              HAPPY PLATES. HAPPY PEOPLE.
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-heading">
              Straight From Our Foodies
            </h2>
          </div>

          {/* 3-Column Review Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="bg-surface border border-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  {/* 5 Stars */}
                  <div className="text-[#c58917] text-sm tracking-wider mb-4">
                    ★★★★★
                  </div>
                  {/* Quote */}
                  <p className="text-muted text-[14px] sm:text-[15px] leading-relaxed mb-6">
                    “{review.quote}”
                  </p>
                </div>

                {/* Reviewer Avatar & Info */}
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#f5ebd9] text-heading font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-heading leading-tight">
                      {review.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                      {review.city} · Verified customer
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. BOTTOM CTA BANNER */}
      <section className="bg-page py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="bg-[#f6e4c6] rounded-2xl px-6 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
                DIL SE BANAYA, AAPKE LIYE.
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-heading leading-tight mb-2">
                Craving Something Delicious?
              </h2>
              <p className="text-muted text-sm sm:text-[15px]">
                Your next favourite meal is just a few clicks away.
              </p>
            </div>

            <Link to="/menu" className="btn-primary shrink-0 self-start md:self-auto">
              Order Your Favourite Food <ArrowRight className="w-4 h-4" />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}