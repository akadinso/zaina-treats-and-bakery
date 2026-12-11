import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import About from "@/components/About";
import Visit from "@/components/Visit";
import { Back } from "@hugeicons/core-free-icons";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <About />
      <Visit />
      <BackToTop />
    </>
  );
}
