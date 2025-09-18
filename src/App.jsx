import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Hero />
        <Projects />
        <About />
      </main>
      <Footer />
    </>
  );
}
