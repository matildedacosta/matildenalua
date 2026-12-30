import Menu from "@/components/ui/Menu";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import HomeHero from "@/components/sections/HomeHero";
import SobreMatilde from "@/components/sections/SobreMatilde";
import Destaque from "@/components/sections/Destaque";
import Agenda from "@/components/sections/Agenda";
import Discografia from "@/components/sections/Discografia";
import HomeGaleria from "@/components/sections/HomeGaleria";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <HomeHero />
        <SobreMatilde isHome />
        <Destaque />
        <Agenda />
        <Discografia />
        <HomeGaleria />
      </main>
      <Footer isHome />
      <RevealOnScroll />
    </>
  );
}
