import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuPreview from "@/components/MenuPreview";
import FridayNightGrill from "@/components/FridayNightGrill";
import Experience from "@/components/Experience";
import PrivateDiningPreview from "@/components/PrivateDiningPreview";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import ReservationCTA from "@/components/ReservationCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <FridayNightGrill />
      <Experience />
      <PrivateDiningPreview />
      <Testimonials />
      <Gallery />
      <ReservationCTA />
    </>
  );
}