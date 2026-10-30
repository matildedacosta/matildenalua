import Slideshow from '@/components/ui/Slideshow';

const galleryImages = [
  { src: '/images/matilde-na-lua-concert-lights.png', alt: 'Concerto — luzes na plateia' },
  { src: '/images/matilde-na-lua-acoustic.png', alt: 'Matilde na lua — acústico' },
  { src: '/images/matilde-na-lua-dardos.jpg', alt: 'Matilde na lua — dardos' },
  { src: '/images/matilde-na-lua-copo-de-vinho.png', alt: 'Matilde na lua' },
  { src: '/images/matilde-na-lua-a-caminhar.jpg', alt: 'Matilde na lua — a caminhar' },
  { src: '/images/matilde-na-lua-behind-the-scenes.png', alt: 'Matilde na lua — bastidores' },
  { src: '/images/matilde-na-lua-scrabble.jpg', alt: 'Matilde na lua — Jogada em Scrabble' },
  { src: '/images/matilde-na-lua-bucólico.png', alt: 'Matilde na lua — bucólico' },
  { src: '/images/matilde-na-lua-piano-song.png', alt: 'Matilde na lua — piano' },
  { src: '/images/matilde-na-lua-bilhar.jpg', alt: 'Matilde na lua — bilhar' },
];

export default function Galeria() {
  return (
    <section id="galeria">
      <Slideshow images={galleryImages} aspectRatio="1068/1602" />
    </section>
  );
}
