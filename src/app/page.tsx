import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuShowcase } from "@/components/MenuShowcase";
import { MenuHighlights } from "@/components/MenuHighlights";
import { About } from "@/components/About";
import { Location } from "@/components/Location";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { OrderBand } from "@/components/OrderBand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuShowcase />
        <MenuHighlights variant="featured" />
        <About />
        <Location />
        <Gallery />
        <Testimonials />
        <OrderBand />
      </main>
      <Footer />
    </>
  );
}
