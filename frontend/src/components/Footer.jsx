import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-auto">
      <Container className="py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Brand */}
        <div>
          <h3 className="text-lg font-bold text-white mb-2">
            Khao Khilao Dhaba
          </h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            100% Pure Vegetarian North Indian &amp; Dhaba classics, cooked fresh
            to order with authentic spices.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-amber-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="/menu" className="hover:text-amber-400 transition-colors">
                Explore Menu
              </a>
            </li>
            <li>
              <a href="/cart" className="hover:text-amber-400 transition-colors">
                Your Cart
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">
            Visit Us
          </h4>
          <p className="text-sm text-stone-400">
            NH-19 Highway Road, Near Main Chowk
          </p>
          <p className="text-sm text-stone-400 mt-1">
            Open Daily: 11:00 AM – 11:00 PM
          </p>
          <p className="text-sm text-amber-400 font-medium mt-2">
            +91 98765 43210
          </p>
        </div>
      </Container>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Khao Khilao Dhaba. All rights reserved.
      </div>
    </footer>
  );
}