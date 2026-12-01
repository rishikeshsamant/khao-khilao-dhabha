# Khao Khilao Dhabha

A full-stack restaurant management and customer-facing online food ordering web application built with React, Tailwind CSS, Django, Django REST Framework, and PostgreSQL. Inspired by authentic dhaba dining and modern vegetarian fast-food hospitality.

# Overview

Khao Khilao Dhaba connects hungry customers with the kitchen through a responsive storefront while giving the restaurant owner full control over menu items, pricing, and incoming orders from a protected admin dashboard.

## Key Features

### Customer Experience

- Browse a responsive homepage featuring popular dishes, restaurant story, customer reviews, and contact details
- Explore the full menu with real-time search and category filtering
- View individual dish details, descriptions, and pricing
- Add items to a persistent shopping cart (powered by localStorage) and adjust quantities
- Complete checkout with customer details, delivery address, and special instructions
- Receive an instant order confirmation with a database Order ID and track live status (Pending, Preparing, Delivered)

### For Restaurent Owner (Admin Dashboard)

- Securely log in using Django authentication with protected admin-only routes
- Add new food items with images, descriptions, categories, and pricing
- Edit existing menu items and update prices in real time
- Delete discontinued items with confirmation safeguards
- View all incoming customer orders along with customer contact info and ordered items
- Update order statuses as food moves from the kitchen to delivery

## Tech Stack

### Frontend 

- HTML5 and CSS3 for semantic structure and styling
- JavaScript (ES6+) for client-side logic
- React + Vite for component-based UI and fast bundling
- Tailwind CSS for utility-first responsive styling
- React Router for client-side navigation

### Backend and Database 

- Python for server-side logic
- Django and Django REST Framework (DRF) for RESTful APIs and authentication
- PostgreSQL for relational data storage (Users, Categories, MenuItems, Customers, Orders, OrderItems)

### Tools and Deployment

- Git and GitHub for version control
- Postman for API endpoint testing
- Vercel for frontend hosting
- Render for backend API and PostgreSQL database hosting

