import Menu from "@/components/ui/Menu";
import Hero from "@/components/sections/Hero";
import SobreMatilde from "@/components/sections/SobreMatilde";
import Destaque from "@/components/sections/Destaque";

export default function Home() {
  return (
    <>
      <Menu />
      <main>
        <Hero />
        <SobreMatilde />
        <Destaque />
      </main>
    </>
  );
}
