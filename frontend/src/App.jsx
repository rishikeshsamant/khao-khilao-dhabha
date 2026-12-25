import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";

import FoodDetails from "./pages/FoodDetails";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import OrderConfirmation from "./pages/OrderConfirmation";
import Checkout from "./pages/Checkout";
import TrackOrder from "./pages/TrackOrder";


export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-heading">
      {/* Top Announcement Bar */}
      <div className="flex min-h-8 w-full items-center justify-center bg-banner px-4 py-1 text-center">
        <p className="font-sans text-xs font-normal leading-4 text-banner-text">
          Made fresh. Served with love. Your neighbourhood dhaba, now at your doorstep.{" "}
          <span className="text-banner-accent font-medium">
            Desi Taste. Dil Se.
          </span>
        </p>
      </div>

      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<FoodDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}