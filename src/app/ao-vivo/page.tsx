import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import SobreMatilde from '@/components/sections/SobreMatilde';
import AoVivoVideos from '@/components/sections/AoVivoVideos';
import Galeria from '@/components/sections/Galeria';
import SpotifyArtist from '@/components/sections/SpotifyArtist';
import Contacto from '@/components/sections/Contacto';
import Footer from '@/components/sections/Footer';

export const metadata: Metadata = {
  title: 'Matilde na lua - ao vivo',
  description: 'Matilde na Lua — ao vivo',
  // URL-only page: keep it out of search engines.
  robots: { index: false, follow: false },
};

export default function AoVivo() {
  return (
    <>
      <main>
        <Hero />
        <SobreMatilde />
        <AoVivoVideos />
        <Galeria />
        <SpotifyArtist />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
