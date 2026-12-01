# Khao Khilao Dhaba — Master Project Blueprint & 60-Day Roadmap

---

## 1. Project Overview & Goals

**Project Name:** Khao Khilao Dhaba  
**Type:** Full-Stack Restaurant Management & Customer-Facing Web Application  
**Target Reference Inspiration:** Aaoji Khaoji Fast Food Center (`aaojikhaojiffc.in`) — Vegetarian Restaurant & Fast Food Center  

### Core System Modules
1. **Customer Website:** Home, Menu, Food Details, Cart, Checkout, Order Tracking, Contact.
2. **Admin Dashboard:** Secure Login, Menu Management (CRUD), Order Management & Status Updates, Customer Order Records, Restaurant Settings.
3. **Backend API:** RESTful endpoints, Authentication & Permissions, Order & Menu Business Logic.
4. **Database:** Relational schema storing Users, Categories, Menu Items, Customers, Orders, Order Items, and Payment/Order Statuses.

---

## 2. Functional Requirements

### Customer-Facing Features (8 Core Flows)
- [ ] **1. Visit Homepage:** View hero banner, restaurant story/highlights, popular dishes, customer reviews, and contact details.
- [ ] **2. Explore Restaurant Menu:** Browse all dishes, filter by category, and search by food name.
- [ ] **3. View Food Details & Prices:** Inspect individual dish descriptions, images, pricing, and select quantities.
- [ ] **4. Add Food to Cart:** Add/remove items, adjust quantities, view live subtotals/totals, and persist cart state across page reloads (`localStorage`).
- [ ] **5. Place an Order:** Review order summary and submit orders to the backend database.
- [ ] **6. Enter Delivery Details:** Fill out validated checkout form (customer name, phone number, delivery address, delivery instructions).
- [ ] **7. Track Order Status:** View order confirmation details, Order ID, and current preparation/delivery status (`Pending`, `Preparing`, `Delivered`).
- [ ] **8. Contact the Restaurant:** Access restaurant address, phone number, opening hours, Google Maps location, and social links.

### Restaurant Owner / Admin Features (7 Core Flows)
- [ ] **1. Log in to Admin Dashboard:** Authenticate securely with admin-only access control and protected routes.
- [ ] **2. Add New Food Items:** Create new dishes with name, category, description, price, and food image upload.
- [ ] **3. Update Food Prices & Details:** Edit existing menu items and pricing dynamically.
- [ ] **4. Delete Food Items:** Remove discontinued dishes with confirmation prompts.
- [ ] **5. View Customer Orders:** Inspect incoming and historical orders with customer contact info and ordered items.
- [ ] **6. Update Order Statuses:** Transition orders through `Pending` → `Preparing` → `Delivered`.
- [ ] **7. Manage Restaurant Information:** Maintain contact details, opening hours, and core store settings.

---

## 3. Technology Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Markup & Styling** | HTML5, CSS3, Tailwind CSS | Page structure, utility-first responsive styling, custom theme |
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
├── frontend/                          # React + Vite + Tailwind CSS application
│   ├── public/
│   ├── src/
│   │   ├── assets/                    # Logos, hero banners, static food images
│   │   ├── components/                # Navbar, Footer, Button, Container, FoodCard, CartItem
│   │   ├── context/                   # CartContext, AuthContext
│   │   ├── data/                      # Temporary mock data (removed in Phase 6)
│   │   ├── pages/                     # Home, Menu, FoodDetails, Cart, Checkout, OrderSuccess, Admin...
│   │   ├── services/                  # API fetch wrappers & base URL configuration
│   │   ├── App.jsx                    # Route definitions & layout wrapper
│   │   └── main.jsx                   # Entry point
│   ├── index.html
│   └── package.json
└── backend/                           # Django + DRF application
    ├── config/                        # Django project settings, root urls, wsgi/asgi
    ├── menu/                          # Category & MenuItem models, serializers, views, urls
    ├── orders/                        # Customer, Order & OrderItem models, serializers, views, urls
    ├── media/                         # Uploaded food images
    ├── manage.py
    └── requirements.txt
```

---

## 5. Complete 60-Day Development Roadmap (10 Phases)

### PART 1: FRONTEND DEVELOPMENT (Days 1–24)

---

#### Phase 1 — Project Foundation (Days 1–6)
**Goal:** Set up everything required to start development.  
**Phase Deliverable:** A running React application with basic navigation and reusable components.

- **Day 1 — Repository & Git Initialization**
  - [ ] 1. Create project folder `khao-khilao-dhaba`
  - [ ] 2. Create GitHub repository
  - [ ] 3. Initialize Git (`git init`)
  - [ ] 4. Add `README.md` (and commit this blueprint file)
  - [ ] 5. Make first commit
- **Day 2 — React + Vite Setup**
  - [ ] 1. Create `frontend` folder
  - [ ] 2. Set up React using Vite (`npm create vite@latest`)
  - [ ] 3. Run React app locally (`npm run dev`)
  - [ ] 4. Remove default Vite boilerplate content
  - [ ] 5. Create initial homepage placeholder
- **Day 3 — Tailwind CSS & Folder Architecture**
  - [ ] 1. Install and configure Tailwind CSS
  - [ ] 2. Create `components` folder
  - [ ] 3. Create `pages` folder
  - [ ] 4. Create `assets` folder
  - [ ] 5. Set up global CSS styles
- **Day 4 — Brand Identity & Design System**
  - [ ] 1. Choose restaurant color palette (warm saffron/terracotta/amber + neutral backgrounds)
  - [ ] 2. Choose Google Fonts (headings + clean body typography)
  - [ ] 3. Collect high-quality vegetarian Indian/dhaba food images
  - [ ] 4. Create simple restaurant logo
  - [ ] 5. Define reusable button and card utility styles
- **Day 5 — Core Reusable UI Components**
  - [ ] 1. Create `Navbar` component
  - [ ] 2. Create `Footer` component
  - [ ] 3. Create reusable `Button` component
  - [ ] 4. Create reusable `Container` component
  - [ ] 5. Import and assemble components into `App.jsx`
- **Day 6 — Client-Side Routing**
  - [ ] 1. Install and set up `react-router-dom`
  - [ ] 2. Create `Home` route (`/`)
  - [ ] 3. Create `Menu` route (`/menu`)
  - [ ] 4. Create `Cart` route (`/cart`)
  - [ ] 5. Test navigation across all routes

---

#### Phase 2 — Homepage Development (Days 7–12)
**Goal:** Build the complete restaurant homepage.  
**Phase Deliverable:** A complete, responsive restaurant homepage.

- **Day 7 — Homepage Structure & Hero**
  - [ ] 1. Create homepage section layout
  - [ ] 2. Integrate `Navbar`
  - [ ] 3. Add Hero section
  - [ ] 4. Add restaurant name ("Khao Khilao Dhaba") and tagline
- **Day 8 — Hero Visuals & Primary CTAs**
  - [ ] 1. Add hero background image with contrast overlay
  - [ ] 2. Add **Order Now** button
  - [ ] 3. Add **View Menu** button
  - [ ] 4. Make CTA buttons clickable and route properly
- **Day 9 — Popular Dishes Showcase**
  - [ ] 1. Create Popular Dishes section
  - [ ] 2. Create initial `FoodCard` component
  - [ ] 3. Add food images
  - [ ] 4. Add food names and prices
- **Day 10 — About Us & Restaurant Story**
  - [ ] 1. Create About Us section
  - [ ] 2. Write authentic restaurant description
  - [ ] 3. Add restaurant/kitchen image
  - [ ] 4. Add restaurant highlights (e.g., 100% Pure Veg, Freshly Prepared, Fast Delivery)
- **Day 11 — Social Proof & Contact Section**
  - [ ] 1. Create customer reviews section
  - [ ] 2. Add 3 sample customer reviews
  - [ ] 3. Create contact section
  - [ ] 4. Add address and phone details
- **Day 12 — Mobile Responsiveness & Phase Push**
  - [ ] 1. Complete `Footer` with quick links and copyright
  - [ ] 2. Make entire homepage responsive
  - [ ] 3. Test mobile layout in browser DevTools
  - [ ] 4. Fix spacing and alignment issues
  - [ ] 5. Push code to GitHub

---

#### Phase 3 — Menu and Food Details (Days 13–18)
**Goal:** Allow customers to explore food items.  
**Phase Deliverable:** Customers can browse, search, filter, and view food items.

- **Day 13 — Menu Page Scaffolding**
  - [ ] 1. Create `Menu` page (`Menu.jsx`)
  - [ ] 2. Create menu layout container
  - [ ] 3. Add menu heading and subtitle
  - [ ] 4. Create responsive food grid
- **Day 14 — Mock Menu Dataset & Dynamic Rendering**
  - [ ] 1. Create sample food data file in JavaScript
  - [ ] 2. Add 10 realistic food items with categories
  - [ ] 3. Add food name, price, description, and image URLs
  - [ ] 4. Render food cards dynamically using `.map()`
- **Day 15 — Complete FoodCard Component**
  - [ ] 1. Refine `FoodCard` component
  - [ ] 2. Display food image cleanly
  - [ ] 3. Display concise food description
  - [ ] 4. Display formatted price (`₹`)
  - [ ] 5. Add **Add to Cart** button
- **Day 16 — Category Filtering**
  - [ ] 1. Define food categories (e.g., All, Starters, Main Course, Breads, Rice & Biryani, Beverages)
  - [ ] 2. Create interactive category filter buttons
  - [ ] 3. Implement category filtering logic
  - [ ] 4. Test filtering across all categories
- **Day 17 — Food Details Page**
  - [ ] 1. Create `FoodDetails` page (`/menu/:id`)
  - [ ] 2. Display selected food item details
  - [ ] 3. Display full description and price
  - [ ] 4. Add interactive quantity selector (`-` / `+`)
- **Day 18 — Real-Time Search & Empty States**
  - [ ] 1. Add search bar input to Menu page
  - [ ] 2. Implement case-insensitive food search
  - [ ] 3. Add friendly empty search result message
  - [ ] 4. Test combined search + category filtering

---

#### Phase 4 — Cart and Checkout UI (Days 19–24)
**Goal:** Build the complete customer ordering interface.  
**Phase Deliverable:** A working frontend shopping cart and checkout experience (local state before backend integration).

- **Day 19 — Cart Page & CartItem UI**
  - [ ] 1. Create `Cart` page (`Cart.jsx`)
  - [ ] 2. Create `CartItem` component
  - [ ] 3. Display selected food name, image, and unit price
  - [ ] 4. Display selected item quantity
- **Day 20 — Cart State Actions**
  - [ ] 1. Implement Add item to cart functionality (handle duplicate items cleanly)
  - [ ] 2. Implement Increase quantity action
  - [ ] 3. Implement Decrease quantity action
  - [ ] 4. Implement Remove item action
- **Day 21 — Price Calculations & Empty Cart UI**
  - [ ] 1. Calculate per-item subtotal (`price * quantity`)
  - [ ] 2. Calculate overall cart total price
  - [ ] 3. Display cart summary & total
  - [ ] 4. Handle empty cart state with "Browse Menu" CTA
- **Day 22 — Cart Persistence & Navbar Badge**
  - [ ] 1. Save cart state to `localStorage` on every change
  - [ ] 2. Hydrate/load cart from `localStorage` on page refresh
  - [ ] 3. Display live cart item count badge in `Navbar`
  - [ ] 4. Test persistence across browser refreshes
- **Day 23 — Checkout Page & Delivery Form**
  - [ ] 1. Create `Checkout` page (`/checkout`)
  - [ ] 2. Add customer name input field
  - [ ] 3. Add phone number input field
  - [ ] 4. Add delivery address textarea/field
  - [ ] 5. Add optional delivery instructions field
- **Day 24 — Form Validation & Order Confirmation UI**
  - [ ] 1. Validate checkout form inputs (required fields, valid phone number)
  - [ ] 2. Add read-only order summary sidebar/card
  - [ ] 3. Add **Place Order** button
  - [ ] 4. Create order confirmation UI screen

---

### PART 2: BACKEND, DATABASE & FULL-STACK INTEGRATION (Days 25–60)

---

#### Phase 5 — Python Backend Setup (Days 25–30)
**Goal:** Start building the actual backend using Python & Django.  
**Phase Deliverable:** Python backend with a working food database and menu APIs.

- **Day 25 — Django Environment & Project Setup**
  - [ ] 1. Create `backend` folder
  - [ ] 2. Create Python virtual environment (`python -m venv venv`)
  - [ ] 3. Activate virtual environment
  - [ ] 4. Install Django (`pip install django`)
  - [ ] 5. Create Django project (`django-admin startproject config .`)
- **Day 26 — Django REST Framework & Menu App**
  - [ ] 1. Install Django REST Framework (`pip install djangorestframework`)
  - [ ] 2. Create Django app named `menu` (`python manage.py startapp menu`)
  - [ ] 3. Register `rest_framework` and `menu` in `INSTALLED_APPS`
  - [ ] 4. Run backend development server (`python manage.py runserver`)
  - [ ] 5. Test server in browser
- **Day 27 — MenuItem Database Model**
  - [ ] 1. Create `MenuItem` model in `menu/models.py`
  - [ ] 2. Add `name` field (`CharField`)
  - [ ] 3. Add `description` field (`TextField`)
  - [ ] 4. Add `price` field (`DecimalField`)
  - [ ] 5. Add `category` and `image` fields
- **Day 28 — Migrations & Django Admin**
  - [ ] 1. Create database migrations (`python manage.py makemigrations`)
  - [ ] 2. Apply migrations (`python manage.py migrate`)
  - [ ] 3. Create Django superuser (`python manage.py createsuperuser`)
  - [ ] 4. Register `MenuItem` in `menu/admin.py`
  - [ ] 5. Add sample food items via `/admin`
- **Day 29 — Menu List REST API**
  - [ ] 1. Create `MenuItemSerializer` in `menu/serializers.py`
  - [ ] 2. Create menu list API view in `menu/views.py`
  - [ ] 3. Configure menu API URL in `menu/urls.py` and `config/urls.py`
  - [ ] 4. Test `GET /api/menu/` endpoint in browser/Postman
- **Day 30 — Food Detail API & Git Push**
  - [ ] 1. Create individual food detail API view (`GET /api/menu/<id>/`)
  - [ ] 2. Test individual food endpoint with valid IDs
  - [ ] 3. Test invalid food ID handling (proper `404 Not Found`)
  - [ ] 4. Verify JSON API response structure
  - [ ] 5. Push backend codebase to GitHub

---

#### Phase 6 — Database and API Development (Days 31–36)
**Goal:** Connect your frontend to your Python backend and PostgreSQL.  
**Phase Deliverable:** Your website displays real PostgreSQL database data through REST APIs.

- **Day 31 — PostgreSQL Setup & Connection**
  - [ ] 1. Install/set up PostgreSQL locally
  - [ ] 2. Create PostgreSQL database (`khao_khilao_dhaba_db`)
  - [ ] 3. Install `psycopg2-binary` and configure `DATABASES` in `settings.py`
  - [ ] 4. Connect Django to PostgreSQL
  - [ ] 5. Run migrations on PostgreSQL
- **Day 32 — Category Model & Foreign Key Relationship**
  - [ ] 1. Create `Category` model in `menu/models.py`
  - [ ] 2. Link `MenuItem` to `Category` via `ForeignKey`
  - [ ] 3. Migrate and add sample categories in Django Admin
  - [ ] 4. Update `menu/admin.py` to manage both Categories and MenuItems
- **Day 33 — Category & Filtered Menu APIs**
  - [ ] 1. Create API endpoint for all categories (`GET /api/categories/`)
  - [ ] 2. Update food items API endpoint
  - [ ] 3. Add query-parameter category filtering (`?category=...`)
  - [ ] 4. Test all API endpoints in Postman
- **Day 34 — CORS & Frontend-Backend Connection**
  - [ ] 1. Install and configure `django-cors-headers`
  - [ ] 2. Connect React frontend to Django API base URL
  - [ ] 3. Fetch menu items in React using `fetch()` / `axios`
  - [ ] 4. Display live backend food data on Menu page
- **Day 35 — UI States & Mock Data Removal**
  - [ ] 1. Remove hardcoded JavaScript food data file
  - [ ] 2. Load menu data exclusively from backend API
  - [ ] 3. Add loading spinner/skeleton state
  - [ ] 4. Add user-friendly error state for failed API requests
  - [ ] 5. Add empty state when no dishes exist
- **Day 36 — Full Menu & Detail API Integration**
  - [ ] 1. Connect `FoodDetails` page to `GET /api/menu/<id>/`
  - [ ] 2. Connect category filter buttons to `GET /api/categories/`
  - [ ] 3. Test search and category filtering with live database items
  - [ ] 4. Verify end-to-end menu browsing integration

---

#### Phase 7 — Authentication and Admin Dashboard (Days 37–42)
**Goal:** Give the restaurant owner secure control over menu items.  
**Phase Deliverable:** The restaurant owner can securely log in and manage menu items through the dashboard.

- **Day 37 — Admin Login Page UI**
  - [ ] 1. Create `AdminLogin` page (`/admin/login`)
  - [ ] 2. Create clean login form UI
  - [ ] 3. Add username and password input fields
  - [ ] 4. Connect login form submission to backend auth endpoint
- **Day 38 — Django Authentication & Permissions**
  - [ ] 1. Set up Django authentication (Token / JWT / Session auth)
  - [ ] 2. Configure login and logout endpoints
  - [ ] 3. Add `IsAdminUser` permissions to write/edit/delete endpoints
  - [ ] 4. Test login, token storage, and logout flows
- **Day 39 — Admin Dashboard Shell & Navigation**
  - [ ] 1. Create `AdminDashboard` page (`/admin/dashboard`)
  - [ ] 2. Create admin dashboard layout wrapper
  - [ ] 3. Create admin sidebar component
  - [ ] 4. Add dashboard navigation links (Menu Items, Add Food, Orders)
- **Day 40 — Add Food Item Form UI**
  - [ ] 1. Create `AddFood` page (`/admin/add-food`)
  - [ ] 2. Add food name input and category selector
  - [ ] 3. Add description textarea
  - [ ] 4. Add price input
  - [ ] 5. Add food image upload field (`FormData` / `multipart/form-data`)
- **Day 41 — Create & Edit Food API Integration**
  - [ ] 1. Connect Add Food form to `POST /api/menu/` endpoint
  - [ ] 2. Verify new food item creation and image storage
  - [ ] 3. Create `EditFood` page (`/admin/edit-food/:id`)
  - [ ] 4. Connect Edit Food form to `PUT/PATCH /api/menu/<id>/`
- **Day 42 — Delete Food & Protected Route Guards**
  - [ ] 1. Implement Delete Food functionality (`DELETE /api/menu/<id>/`)
  - [ ] 2. Add delete confirmation modal/dialog
  - [ ] 3. Create `ProtectedRoute` wrapper for all `/admin/*` pages
  - [ ] 4. Test unauthorized access redirects and admin permissions

---

#### Phase 8 — Orders and Frontend-Backend Integration (Days 43–48)
**Goal:** Make the end-to-end ordering and fulfillment system functional.  
**Phase Deliverable:** Customers can place real orders and restaurant owners can manage and update their statuses.

- **Day 43 — Order Database Models**
  - [ ] 1. Create `Customer` model (name, phone, address)
  - [ ] 2. Create `Order` model (customer FK, total_amount, status, instructions, created_at)
  - [ ] 3. Create `OrderItem` model (order FK, menu_item FK, quantity, price)
  - [ ] 4. Run migrations and verify relational integrity
- **Day 44 — Order Serializers & Creation API**
  - [ ] 1. Create nested `OrderSerializer` and `OrderItemSerializer`
  - [ ] 2. Create order creation & listing API views (`POST /api/orders/`, `GET /api/orders/`)
  - [ ] 3. Handle customer record creation/lookup on order submission
  - [ ] 4. Handle atomic creation of multiple `OrderItem` rows
- **Day 45 — Checkout-to-Backend Integration**
  - [ ] 1. Connect `Checkout` page form submission to `POST /api/orders/`
  - [ ] 2. Submit validated customer delivery details
  - [ ] 3. Submit serialized cart items and quantities
  - [ ] 4. Verify order persistence in PostgreSQL
- **Day 46 — Dynamic Order Confirmation Page**
  - [ ] 1. Create `OrderConfirmation` page (`/order-confirmation/:id`)
  - [ ] 2. Display generated Order ID and status
  - [ ] 3. Display itemized order receipt and delivery details
  - [ ] 4. Clear cart state and `localStorage` immediately after successful order
- **Day 47 — Admin Orders Management View**
  - [ ] 1. Create `AdminOrders` page (`/admin/orders`)
  - [ ] 2. Fetch all customer orders from `GET /api/orders/`
  - [ ] 3. Display customer name, phone, address, and instructions
  - [ ] 4. Display ordered food items, quantities, and total amount
- **Day 48 — Order Status Workflow**
  - [ ] 1. Add `status` choices field to `Order` model
  - [ ] 2. Configure `Pending` status (default)
  - [ ] 3. Configure `Preparing` status
  - [ ] 4. Configure `Delivered` status
  - [ ] 5. Connect status dropdown/buttons in Admin Orders to `PATCH /api/orders/<id>/`

---

#### Phase 9 — Testing and Deployment (Days 49–54)
**Goal:** Make the application reliable and accessible online.  
**Phase Deliverable:** Your restaurant web application is live on the internet.

- **Day 49 — Customer Journey End-to-End QA**
  - [ ] 1. Test homepage layout, links, and CTAs
  - [ ] 2. Test menu page loading
  - [ ] 3. Test food search accuracy
  - [ ] 4. Test category filtering
  - [ ] 5. Test cart add/update/remove/persistence
- **Day 50 — Checkout & Admin Journey QA**
  - [ ] 1. Test checkout form validation and submission
  - [ ] 2. Test order creation and confirmation receipt
  - [ ] 3. Test admin login and route protection
  - [ ] 4. Test food Create, Read, Update, Delete (CRUD)
  - [ ] 5. Test admin order viewing and status updates
- **Day 51 — Bug Fixing & Edge-Case Hardening**
  - [ ] 1. Fix identified frontend UI/state bugs
  - [ ] 2. Fix identified backend API/serializer bugs
  - [ ] 3. Handle invalid user inputs gracefully
  - [ ] 4. Handle network/API error states cleanly
- **Day 52 — Production Configuration**
  - [ ] 1. Set up `.env` files and production environment variables (`SECRET_KEY`, `DEBUG=False`, `DATABASE_URL`)
  - [ ] 2. Prepare Django `settings.py` for production (`whitenoise`, CORS origins)
  - [ ] 3. Configure `ALLOWED_HOSTS`
  - [ ] 4. Configure static and media file serving
- **Day 53 — Backend Deployment on Render**
  - [ ] 1. Deploy Django backend service on Render
  - [ ] 2. Provision and connect production PostgreSQL database on Render
  - [ ] 3. Run production database migrations and create production superuser
  - [ ] 4. Test deployed REST API endpoints via Postman
- **Day 54 — Frontend Deployment on Vercel**
  - [ ] 1. Deploy React + Vite frontend on Vercel
  - [ ] 2. Configure `VITE_API_URL` environment variable pointing to Render API
  - [ ] 3. Test live production website end-to-end
  - [ ] 4. Fix any CORS, routing (`vercel.json` rewrites), or media issues

---

#### Phase 10 — Final Polish and Launch (Days 55–60)
**Goal:** Turn your project into a standout, portfolio-ready showcase.  
**Phase Deliverable:** A deployed, documented restaurant web application ready for your portfolio.

- **Day 55 — Visual & UI Polish**
  - [ ] 1. Refine homepage visual hierarchy and hero polish
  - [ ] 2. Refine menu card hover effects, badges, and pricing layout
  - [ ] 3. Audit typography consistency across all pages
  - [ ] 4. Audit padding, margins, and whitespace
- **Day 56 — Cross-Device Mobile Audit**
  - [ ] 1. Improve mobile responsiveness across all views
  - [ ] 2. Test multiple viewport sizes (375px, 768px, 1024px, 1440px)
  - [ ] 3. Fix mobile hamburger navigation drawer
  - [ ] 4. Fix mobile cart layout and checkout button accessibility
- **Day 57 — Business Info & Local SEO Details**
  - [ ] 1. Add restaurant opening hours
  - [ ] 2. Add full contact details (phone, email, address)
  - [ ] 3. Add Google Maps embed or directions link
  - [ ] 4. Add social media links in Footer
- **Day 58 — Portfolio Documentation (`README.md`)**
  - [ ] 1. Write complete, well-formatted `README.md`
  - [ ] 2. Capture and embed high-resolution project screenshots (Home, Menu, Cart, Admin)
  - [ ] 3. Document full technology stack and architecture
  - [ ] 4. Write clear local installation and setup instructions
  - [ ] 5. Add live website and API links at the top of `README.md`
- **Day 59 — Demo Recording & Final Smoke Test**
  - [ ] 1. Record a short project walkthrough/demo video
  - [ ] 2. Perform final customer journey smoke test on live URL
  - [ ] 3. Perform final admin journey smoke test on live URL
  - [ ] 4. Fix any remaining critical issues
- **Day 60 — Launch & Retrospective**
  - [ ] 1. Publish project launch post (LinkedIn / X / Dev community)
  - [ ] 2. Share public GitHub repository link
  - [ ] 3. Share live Vercel website link
  - [ ] 4. Write a 60-day journey retrospective summarizing lessons learned
  - [ ] 5. Celebrate your launch!

---

