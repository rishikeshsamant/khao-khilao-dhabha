import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Leaf, Flame, Heart } from "lucide-react";

export default function Home() {
  return (
    <main>
      {/* 1. HERO SECTION CONTAINER */}
      <section className="bg-hero py-14 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN (6 of 12 columns on desktop) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            
            {/* 2. PILL BADGE */}
            <div className="inline-flex items-center gap-2 bg-[#fff0d4] px-3.5 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-heading/80">
                A LITTLE PUNJAB, ON YOUR PLATE
              </span>
            </div>

            {/* 3. DISPLAY HEADLINE & SUBTITLE */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-heading leading-[1.12] tracking-tight mb-5">
              Authentic Desi <br />
              Flavours, <br />
              <span className="text-brand">Served Fresh.</span>
            </h1>

            <p className="text-muted text-base sm:text-[17px] leading-relaxed max-w-[460px] mb-8">
              From delicious thalis to mouth-watering curries, enjoy the taste of a
              traditional dhaba from the comfort of your home.
            </p>

            {/* 4A. CTA BUTTONS (Using <Link> + your index.css button classes) */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <Link to="/menu" className="btn-primary">
                Explore Menu <ArrowRight className="w-4 h-4" />
              </Link>

              <Link to="/menu" className="btn-secondary">
                <ShoppingBag className="w-4 h-4 text-heading" /> Order Now
              </Link>
            </div>

            {/* 4B. 3 TRUST BADGES */}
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

          {/* RIGHT COLUMN PLACEHOLDER (Reserved for Day 8 Thali Image) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border-2 border-dashed border-[#e7cda3] flex items-center justify-center text-muted text-sm">
              Day 8: Punjabi Thali Image
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}