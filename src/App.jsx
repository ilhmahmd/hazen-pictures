import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import BehindTheScene from "./components/BehindTheScene";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <About />
      <Works />
      <BehindTheScene />
      <Footer />
    </div>
  );
}
