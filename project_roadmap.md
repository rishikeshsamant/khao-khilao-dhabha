# Khao Khilao Dhaba — Master Project Blueprint & 60-Day Roadmap (UI-Aligned Edition)

> **Repository Reference Document**  
> Save this file as `PROJECT_BLUEPRINT_AND_ROADMAP.md` in the root directory of your `khao-khilao-dhaba` repository (alongside `README.md`) as your permanent single source of truth for UI specs, features, architecture, daily checklists, and developer logs.

---

## 1. Project Overview & UI Alignment Summary

**Project Name:** Khao Khilao Dhaba  
**Tagline:** *Desi Taste. Dil Se. — A Little Punjab, On Your Plate.*  
**Type:** Full-Stack 100% Pure Vegetarian Restaurant & Dhaba Ordering Web Application  
**Target Reference Inspiration:** Aaoji Khaoji Fast Food Center (`aaojikhaojiffc.in`) & Custom Figma Make Prototype  

### Key Figma UI Specs Integrated into This Roadmap
1. **Top Announcement Bar:** Dark wood bar (`#34281f`) with cream text (`#fff4df`) and amber accent (`#f5bc65`): *"Made fresh. Served with love. Your neighbourhood dhaba, now at your doorstep. Desi Taste. Dil Se."*
2. **Sticky Header & Full Navigation:** Circular orange (`#e85d26`) plate/cloche SVG logo + *"Khao Khilao / DHABA"* wordmark, 4 primary links (`Home`, `Menu`, `About Us`, `Contact`), live Cart bag icon with badge (`0`), `Login` link (`/login`), `Order Now` primary CTA, and a responsive mobile hamburger drawer.
3. **Asymmetric Split Hero Section (`#fff7ea`):**
   - **Left Column:** Pill badge (*"A LITTLE PUNJAB, ON YOUR PLATE"*), `Poppins` display headline (*"Authentic Desi Flavours, Served Fresh."*), subtitle, dual CTAs (`Explore Menu` + `Order Now`), and 3 trust badges (*Freshly Prepared*, *Authentic Taste*, *Made With Love*).
   - **Right Column:** Rounded-arch Punjabi Thali hero image (`/images/punjabi-thali.png`), dashed decorative ring (`#e7cda3`), floating `4.8 ★★★★★` rating card (*"Loved by 1,200+ foodies"*), and floating `● 100% Pure Vegetarian` badge.
4. **4-Column Value Proposition Strip:** *Desi recipes, asli taste*, *Fresh, every single day*, *Good food. Great prices.*, and *Hot food, at your door*.
5. **6 Circular Category Shortcuts (*"What are you craving today?"*):** *North Indian Meals*, *Thalis*, *Main Course*, *Breads*, *Snacks*, and *Beverages* — each linking directly to `/menu?category=...`.
6. **Enhanced `FoodCard` Component:** 1.5:1 aspect image, `BESTSELLER` badge (`#f5b841`), floating `★ 4.8` rating badge, green **Pure Veg** dot-in-square FSSAI indicator, description, price in `₹`, and an `ADD +` button that morphs into an inline `- / qty / +` stepper once added to the cart.
7. **Homepage Story, Social Proof & Bottom CTA:**
   - *"OUR STORY — A Little Taste of Home"* split section with restaurant photo, golden *"Good food. Even better memories."* badge, and *"Get to Know Us →"* CTA (`/about`).
   - *"Straight From Our Foodies"* 3-column review grid (*Aarav Sharma*, *Priya Mehta*, *Rohan Verma*).
   - Warm amber bottom CTA card (`#f6e4c6` — *"Craving Something Delicious?"* → `/menu`).
8. **Standalone `About Us` (`/about`), `Contact` (`/contact`), `Login` (`/login`) & `Track Order` (`/track-order`) Pages:** Dedicated pages matching every header/footer link and customer order-tracking requirement.
9. **Rich 4-Column Dark Footer (`#30251f`):** Brand bio, Quick Links, *Come Find Us* (`24, Main Market, Green Park, New Delhi – 110016`, `+91 98765 43210`, `hello@khaokhilao.in`), *Opening Hours* (`11:00 AM – 11:00 PM, Every day`), social links, and bottom-bar **`Restaurant Admin ↗`** link (`/admin/login`).
10. **Architecture Translation:** Converts Figma Make's single-file TypeScript prototype (`src/App.tsx` + `useState` view switching) into clean, modular **JavaScript (`.jsx`)**, **`npm`**, **`react-router-dom`**, **Django + DRF**, and **PostgreSQL**.

---

## 2. Functional Requirements

### Customer-Facing Features (10 Core Flows)
- [ ] **1. Visit Homepage (`/`):** View top announcement bar, split hero with floating rating/veg badges, 4-pillar trust strip, 6 circular category shortcuts, 4 bestseller cards, *Our Story* section, 3 verified reviews, and bottom CTA banner.
- [ ] **2. Explore Restaurant Menu (`/menu`):** Browse all 100% Pure Veg dishes, filter by the 6 Figma categories (including URL query support like `/menu?category=Thalis`), and search in real time.
- [ ] **3. View Food Details & Ratings (`/menu/:id`):** Inspect individual dish descriptions, star ratings, Pure Veg badge, bestseller tag, pricing, and select quantities.
- [ ] **4. Add Food to Cart (`/cart` & Inline Stepper):** Add/remove items, adjust quantities directly from `FoodCard` (`ADD +` ↔ `- 1 +`) or `/cart`, view live subtotals/totals, and persist cart state in `localStorage`.
- [ ] **5. Enter Delivery Details & Place Order (`/checkout`):** Fill out validated checkout form (customer name, phone number, delivery address, delivery instructions) and submit orders to PostgreSQL.
- [ ] **6. View Order Confirmation (`/order-confirmation/:id`):** View generated Order ID, itemized receipt, and live status badge.
- [ ] **7. Track Order Status (`/track-order`):** Look up real-time kitchen/delivery status (`Pending` → `Preparing` → `Delivered`) using Order ID and phone number.
- [ ] **8. Read Restaurant Story (`/about`):** Explore Khao Khilao Dhaba's story, Pure Veg promise, and customer testimonials.
- [ ] **9. Contact the Restaurant (`/contact`):** Access address (Green Park, New Delhi), click-to-call phone, email, opening hours (11 AM – 11 PM), Google Maps directions, and inquiry form.
- [ ] **10. Customer / Staff Login (`/login`):** Unified entry point allowing customers to view past orders and directing restaurant staff to the Admin Dashboard.

### Restaurant Owner / Admin Features (7 Core Flows)
- [ ] **1. Log in to Admin Dashboard (`/admin/login`):** Accessible via the Footer's `Restaurant Admin ↗` link with protected route guards.
- [ ] **2. Add New Food Items (`/admin/add-food`):** Create new dishes with name, category, description, price, rating, `is_bestseller` flag, and food image upload.
- [ ] **3. Update Food Prices & Details (`/admin/edit-food/:id`):** Edit existing menu items, bestseller badges, and pricing dynamically.
- [ ] **4. Delete Food Items:** Remove discontinued dishes with confirmation modal.
- [ ] **5. View Customer Orders (`/admin/orders`):** Inspect incoming and historical orders with customer contact info, instructions, and ordered items.
- [ ] **6. Update Order Statuses:** Transition orders through `Pending` → `Preparing` → `Delivered`.
- [ ] **7. Manage Restaurant Info & Overview (`/admin/dashboard`):** View total orders, active menu count, revenue summary, and store hours/contact settings.

---

## 3. Technology Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Markup & Styling** | HTML5, CSS3, Tailwind CSS v4 (`@theme`) | Page structure, custom Figma warm palette (`#c84616`, `#fffaf3`, `#30251f`), utility classes |
| **Frontend Language** | JavaScript (ES6+) | Client-side logic, state management, API integration |
| **Frontend Framework** | React + Vite | Component-based SPA, fast dev server, client-side routing (`react-router-dom`) |
| **Backend Language** | Python 3 | Server-side programming and business logic |
| **Backend Framework** | Django + Django REST Framework (DRF) | ORM, admin panel, serializers, REST API views, authentication |
| **Database** | PostgreSQL | Production-grade relational data persistence |
| **Version Control** | Git + GitHub | Source code management, branching, commit history |
| **API Testing** | Postman | Testing GET/POST/PUT/DELETE endpoints, auth headers, edge cases |
| **Frontend Hosting** | Vercel | Continuous deployment for the React + Vite frontend |
| **Backend Hosting** | Render | Production hosting for Django + DRF + PostgreSQL |

> **Golden Rule:** Do not try to master every tool upfront. Install and configure each technology strictly when the roadmap phase requires it.

---

## 4. Recommended Repository Structure

```text
khao-khilao-dhaba/
├── PROJECT_BLUEPRINT_AND_ROADMAP.md   # This master reference & roadmap file
├── README.md                          # Public portfolio documentation & setup guide
├── .gitignore                         # Ignore node_modules, venv, .env, __pycache__, dist
├── frontend/                          # React + Vite + Tailwind CSS v4 application
│   ├── public/
│   │   ├── favicon.png                # Dhaba favicon from Figma assets
│   │   └── images/
│   │       └── punjabi-thali.png      # Hero & Thali dish image from Figma assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── TopBanner.jsx          # Dark top announcement bar (#34281f)
│   │   │   ├── Navbar.jsx             # Sticky header, SVG logo, 4 links, cart badge, mobile drawer
│   │   │   ├── Footer.jsx             # 4-column dark footer (#30251f) + Restaurant Admin link
│   │   │   ├── FoodCard.jsx           # Pure Veg dot badge, rating pill, Bestseller tag, ADD/+/- stepper
│   │   │   ├── CategoryCircle.jsx     # Circular category shortcut button
│   │   │   ├── CartItem.jsx           # Cart row with quantity controls & subtotal
│   │   │   └── ProtectedRoute.jsx     # Admin route guard
│   │   ├── context/
│   │   │   ├── CartContext.jsx        # Global cart state + localStorage sync
│   │   │   └── AuthContext.jsx        # Admin/user auth token state
│   │   ├── data/
│   │   │   └── menuData.js            # Initial Figma dishes & categories (replaced by API in Phase 6)
│   │   ├── pages/
│   │   │   ├── Home.jsx               # Hero, Trust Strip, Categories, Favourites, Story, Reviews, CTA
│   │   │   ├── Menu.jsx               # Search bar, 6 category pills, filtered dish grid
│   │   │   ├── FoodDetails.jsx        # Single dish view (/menu/:id)
│   │   │   ├── About.jsx              # Full Our Story & Pure Veg philosophy page (/about)
│   │   │   ├── Contact.jsx            # Green Park address, hours, map & contact form (/contact)
│   │   │   ├── Cart.jsx               # Shopping basket & bill summary (/cart)
│   │   │   ├── Checkout.jsx           # Delivery form & order submission (/checkout)
│   │   │   ├── OrderConfirmation.jsx  # Receipt & Order ID (/order-confirmation/:id)
│   │   │   ├── TrackOrder.jsx         # Live order status lookup (/track-order)
│   │   │   ├── Login.jsx              # Customer / Staff login (/login)
│   │   │   └── admin/                 # AdminLogin, AdminDashboard, AddFood, EditFood, AdminOrders
│   │   ├── services/
│   │   │   └── api.js                 # Fetch wrapper & VITE_API_URL config
│   │   ├── App.jsx                    # Route definitions & persistent shell
│   │   ├── index.css                  # Tailwind v4 @theme tokens & component utilities
│   │   └── main.jsx                   # BrowserRouter + Context providers entry point
│   └── package.json
└── backend/                           # Django + DRF application
    ├── config/                        # Django project settings, root urls, wsgi/asgi
    ├── menu/                          # Category & MenuItem models, serializers, views, urls
    ├── orders/                        # Customer, Order & OrderItem models, serializers, views, urls
    ├── media/                         # Uploaded food images
    ├── manage.py
    └── requirements.txt