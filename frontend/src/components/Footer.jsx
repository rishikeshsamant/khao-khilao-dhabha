import { Link } from "react-router-dom";
import Container from "./Container";
import BrandLogo from "./BrandLogo";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-banner text-banner-text/85 mt-auto">
      <Container className="pt-14 pb-10">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Logo & Tagline */}
          <div>
            <Link to="/">
              <BrandLogo variant="dark" className="scale-90 origin-left mb-4" />
            </Link>
            <p className="text-sm text-banner-text/80 leading-relaxed max-w-xs">
              Authentic flavours. Warm hospitality. A little taste of home,
              delivered with love.
            </p>
            <p className="text-sm font-semibold text-banner-accent mt-4">
              Desi Taste. Dil Se.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold text-white mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="hover:text-banner-accent transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="hover:text-banner-accent transition-colors"
                >
                  Our Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-banner-accent transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-banner-accent transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Come Find Us */}
          <div>
            <h4 className="text-base font-bold text-white mb-5">
              Come Find Us
            </h4>
            <div className="space-y-3.5 text-sm leading-relaxed">
              <p>24, Main Market, Green Park, New Delhi – 110016</p>
              <p>
                <a
                  href="tel:+919876543210"
                  className="text-banner-accent font-medium hover:underline"
                >
                  +91 98765 43210
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@khaokhilao.in"
                  className="hover:text-banner-accent transition-colors"
                >
                  hello@khaokhilao.in
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Opening Hours & Socials */}
          <div>
            <h4 className="text-base font-bold text-white mb-5">
              Opening Hours
            </h4>
            <p className="text-sm">11:00 AM – 11:00 PM, Every day</p>

            {/* Circular Social Icons (Inline SVGs) */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-banner-text/25 text-banner-text hover:border-banner-accent hover:text-banner-accent transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-banner-text/25 text-banner-text hover:border-banner-accent hover:text-banner-accent transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Divider & 3-Part Legal Bar */}
        <div className="mt-12 pt-6 border-t border-banner-text/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-banner-text/65">
          <p>© {new Date().getFullYear()} Khao Khilao Dhaba. All rights reserved.</p>

          <Link
            to="/login"
            className="inline-flex items-center gap-1 text-banner-accent hover:underline font-medium"
          >
            Restaurant Admin
            <ArrowUpRight size={14} strokeWidth={2} />
          </Link>

          <p>Good food brings people together.</p>
        </div>
      </Container>
    </footer>
  );
}