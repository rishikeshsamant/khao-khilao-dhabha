import Container from "./Container";
import Button from "./Button";
import { ArrowRight, ShoppingBag } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function Navbar({ cartCount = 0 }) {
  return (
    <header className="sticky top-0 z-50 bg-page/95 backdrop-blur border-b border-border">
      <Container className="flex items-center justify-between h-20">
        {/* Brand Logo */}
        <a href="/">
          <BrandLogo className="scale-80" />
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-heading">
          <a href="/" className="text-brand font-semibold transition-colors">
            Home
          </a>
          <a href="/menu" className="hover:text-brand transition-colors">
            Menu
          </a>
          <a href="/about-us" className="hover:text-brand transition-colors">
            About Us
          </a>
          <a href="/contact" className="hover:text-brand transition-colors">
            Contact
          </a>
        </nav>

        {/* Right Actions: Cart Bag + Login + Order Now */}
        <div className="flex items-center gap-5">
          {/* Shopping Bag with Floating Badge */}
          <a
            href="/cart"
            aria-label="View Cart"
            className="relative p-1.5 text-heading hover:text-brand transition-colors"
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white leading-none">
              {cartCount}
            </span>
          </a>

          {/* Login Link */}
          <a
            href="/admin/login"
            className="text-sm font-medium text-heading hover:text-brand transition-colors"
          >
            Login
          </a>

          {/* Primary CTA */}
          <Button variant="primary" className="text-sm px-4 py-2">
            Order Now
            <ArrowRight size={18} strokeWidth={1.8} />
          </Button>
        </div>
      </Container>
    </header>
  );
}