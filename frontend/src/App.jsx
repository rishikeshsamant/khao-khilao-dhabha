import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Container from "./components/Container";
import Button from "./components/Button";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">

      <div className="flex h-8 w-full items-center justify-center bg-banner px-4">
        <h1 className="font-sans text-xs font-normal leading-4 text-banner-text">
          Made fresh. Served with love. Your neighbourhood dhaba, now at your doorstep.{" "}
          <span className="text-banner-accent">
            Desi Taste. Dil Se.
          </span>
        </h1>
      </div>

      <Navbar />

      <main className="flex-grow">
        <Container className="py-16 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-stone-900">
            Welcome to Khao Khilao Dhaba
          </h1>
          <p className="mt-4 text-lg text-stone-600 max-w-xl mx-auto">
            Day 5 core layout shell is live. Test your reusable buttons below:
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="primary" onClick={() => alert("Primary clicked!")}>
              Primary Action
            </Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="outline">Outline Action</Button>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}