import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Container from "./components/Container";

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

      <main className="flex-grow">
        <Container className="py-16 text-center">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-heading">
            Welcome to Khao Khilao Dhaba
          </h1>
          <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
            Day 5 core layout shell is live.
          </p>
        </Container>
      </main>

      <Footer />
    </div>
  );
}