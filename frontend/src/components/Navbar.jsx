import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import Button from "./Button";
import { ArrowRight, ShoppingBag, Menu as MenuIcon, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();

  // Dynamically highlights whichever tab matches the current URL
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-brand font-semibold transition-colors"
      : "text-heading hover:text-brand transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-page/95 backdrop-blur border-b border-border">
      <Container className="flex items-center justify-between h-20">
        {/* Brand Logo -> Home */}
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <BrandLogo className="scale-80 origin-left" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" className={navLinkClass}>
            Menu
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Actions: Cart Bag + Login + Order Now */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Shopping Bag with Live Floating Badge */}
          <Link
            to="/cart"
            aria-label="View Cart"
            onClick={() => setMobileOpen(false)}
            className="relative p-1.5 text-heading hover:text-brand transition-colors"
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[11px] font-bold text-white leading-none">
              {totalItems}
            </span>
          </Link>

          {/* Desktop Login Link */}
          <Link
            to="/login"
            className="hidden md:inline-block text-sm font-medium text-heading hover:text-brand transition-colors"
          >
            Login
          </Link>

          {/* Desktop Primary CTA */}
          <Link to="/menu" className="hidden md:inline-block">
            <Button variant="primary" className="text-sm px-4 py-2">
              Order Now
              <ArrowRight size={18} strokeWidth={1.8} />
            </Button>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-1.5 text-heading hover:text-brand transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-page border-t border-border px-4 py-5">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/menu" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Menu
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Contact
            </NavLink>

            <hr className="border-border my-1" />

            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="text-heading hover:text-brand transition-colors"
            >
              Login
            </Link>
            <Link to="/menu" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full justify-center text-sm py-2.5">
                Order Now
                <ArrowRight size={18} strokeWidth={1.8} />
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
} 
