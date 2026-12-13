import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShieldCheck, Utensils } from "lucide-react";

const ABOUT_PILLARS = [
  {
    icon: Utensils,
    title: "Our food philosophy",
    description: "Real spices. Honest cooking. No shortcuts. We keep our our recipes authentic and our portions generous.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & hygiene",
    description: "Carefully sources produce, a clean kitchen, and fresh preparation-every single day.",
  },
  {
    icon: Heart,
    title: "Hospitality, dil se",
    description: "Affordable meals, friendly faces, and a little extra care in every order. That's our promise.",
  },
];

export default function About() {
  return (
    <main className="bg-page py-14 md:py-20 px-4 sm:px-6 lg:px-8">

      <div className="max-w-[1040px] mx-auto">

        {/* 1. HEADER SECTION */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2.5">
            OUR ROOTS, OUR RECIPES
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-heading leading-tight mb-3">
            A Little Taste of Home
          </h1>
          <p className="text-muted text-sm sm:text-base">
            Traditional hospitality, Honest ingredients. Food from the heart.
          </p>
        </div>

        {/* 2. WIDE FEATURE BANNER IMAGE */}
        <div className="rounded-2xl overflow-hidden shadow-sm border border-border aspect-[16/9] sm:aspect-[21/9] bg-section mb-14 md:mb-16">
          <img
            src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/cc/ce/a8/dhaba-by-claridges.jpg?w=900&h=-1&s=1"
            alt="Khao Khilao Dhaba Dining Area"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 3. STORY NARRATIVE */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-heading mb-4">
            Where every meal feels like family
          </h2>
          <p className="text-muted text-sm sm:text-[15px] leading-relaxed">
            Khao Khilao Dhaba began with a simple idea: everyone deserves a
            delicious, wholesome meal that feels like home. Inspired by North
            India’s lively roadside dhabas, we bring time-honoured family
            recipes to a modern table. Our dal simmers slowly, our breads come
            fresh from the tandoor, and our welcome is always warm.
          </p>
        </div>

        {/* 4. THREE PILLAR CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ABOUT_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-surface border border-border rounded-2xl p-6 sm:p-7 shadow-2xs"
              >
                <IconComponent
                  className="w-5 h-5 text-brand mb-4"
                />
                <h3 className="font-heading font-bold text-base sm:text-[17px] text-heading mb--2.5">
                  {pillar.title}
                </h3>
                <p className="text-muted text-sm leading leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })
          }
        </div>

        {/* 5. CENTERED CTA BUTTON */}
        <div className="text-center">
          <Link to="/menu" className="btn-primary">
            Find Your New Favourite <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>

    </main>
  );
}