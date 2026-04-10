import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Pricing />
      <Footer />
    </>
  );
}