import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Slider from "@/components/Slider"; // Import new slider
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Slider />
      <MenuSection />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}