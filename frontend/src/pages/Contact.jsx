import { useState } from "react";
import {
  MapPin,
  ConciergeBell,
  Clock,
  Heart,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Since there is no backend yet, we simulate a successful submission
    setSubmitted(true);
  };

  return (
    <main className="bg-page py-14 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1140px] mx-auto">
        
        {/* PAGE HEADER */}
        <div className="mb-10 md:mb-12">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-brand mb-2">
            WE’D LOVE TO HEAR FROM YOU
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-heading leading-tight mb-2.5">
            Come Say Namaste
          </h1>
          <p className="text-muted text-sm sm:text-base">
            A question, a celebration, or just a craving? We’re here for you.
          </p>
        </div>

        {/* 2-COLUMN GRID: FORM (LEFT) + DETAILS & MAP (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: CONTACT FORM CARD */}
          <div className="lg:col-span-6 bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-2xs">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-veg-text mx-auto mb-3" />
                <h2 className="font-heading text-xl font-bold text-heading mb-2">
                  Shukriya, {formData.name}!
                </h2>
                <p className="text-muted text-sm max-w-sm mx-auto mb-6">
                  We’ve received your message and our team at Green Park will get
                  back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", message: "" });
                  }}
                  className="btn-secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs sm:text-[13px] font-semibold text-heading mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading outline-none transition-colors focus:border-brand"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-[13px] font-semibold text-heading mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading outline-none transition-colors focus:border-brand"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs sm:text-[13px] font-semibold text-heading mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading outline-none transition-colors focus:border-brand"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs sm:text-[13px] font-semibold text-heading mb-2"
                  >
                    Your message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-heading outline-none transition-colors focus:border-brand resize-y"
                  />
                </div>

                {/* Submit Button */}
                <button type="submit" className="btn-primary w-full">
                  Send Message <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: CONTACT INFO + MAP CARD */}
          <div className="lg:col-span-6">
            <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-heading mb-6">
              There’s always a seat for you.
            </h2>

            {/* Contact Details List */}
            <ul className="space-y-4 mb-8 text-sm text-heading/90">
              <li className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-brand shrink-0 mt-0.5" strokeWidth={1.75} />
                <span>24, Main Market, Green Park, New Delhi – 110016</span>
              </li>
              <li className="flex items-center gap-3.5">
                <ConciergeBell className="w-5 h-5 text-brand shrink-0" strokeWidth={1.75} />
                <a href="tel:+919876543210" className="hover:text-brand transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <Clock className="w-5 h-5 text-brand shrink-0" strokeWidth={1.75} />
                <span>11:00 AM – 11:00 PM, Every day</span>
              </li>
              <li className="flex items-center gap-3.5">
                <Heart className="w-5 h-5 text-brand shrink-0" strokeWidth={1.75} />
                <a
                  href="mailto:hello@khaokhilao.in"
                  className="hover:text-brand transition-colors"
                >
                  hello@khaokhilao.in
                </a>
              </li>
            </ul>

            {/* Map Preview Card matching Figma */}
            <div className="bg-[#eae8db] border border-[#dcd9c8] rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center justify-center min-h-[240px]">
              <MapPin className="w-8 h-8 text-brand mb-3" strokeWidth={1.75} />
              <h3 className="font-heading font-bold text-base text-heading mb-1">
                Find us in Green Park, New Delhi
              </h3>
              <p className="text-xs sm:text-sm text-muted mb-4">
                Map preview placeholder
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Green+Park+Main+Market+New+Delhi+110016"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand hover:text-brand-hover transition-colors"
              >
                Open Google Maps <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}