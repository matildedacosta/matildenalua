import Menu from "@/components/ui/Menu";
import HomeHero from "@/components/sections/HomeHero";
import SobreMatilde from "@/components/sections/SobreMatilde";
import Destaque from "@/components/sections/Destaque";
import Agenda from "@/components/sections/Agenda";
import Discografia from "@/components/sections/Discografia";
import Galeria from "@/components/sections/Galeria";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <HomeHero />
        <SobreMatilde />
        <Destaque />
        <Agenda />
        <Discografia />
        <Galeria />
      </main>
      <Footer showEmail />
    </>
  );
}
