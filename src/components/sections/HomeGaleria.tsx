'use client';

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import Image from 'next/image';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const JOAO = 'João Coelhas';
const BEATRIZ = 'Stories by Beatriz';

const photos = [
  { src: '/images/matilde-na-lua-rocha.jpg', alt: 'Matilde na lua — sentada numa rocha, a escrever', credit: JOAO },
  { src: '/images/matilde-na-lua-ao-vivo-guitarra.jpg', alt: 'Matilde na lua — ao vivo, a cantar e a tocar guitarra', credit: JOAO },
  { src: '/images/matilde-na-lua-copo-de-vinho.png', alt: 'Matilde na lua', credit: BEATRIZ },
  { src: '/images/matilde-na-lua-acoustic.png', alt: 'Matilde na lua — acústico', credit: JOAO },
  { src: '/images/matilde-na-lua-a-caminhar.jpg', alt: 'Matilde na lua — a caminhar', credit: BEATRIZ },
  { src: '/images/matilde-na-lua-eucaliptos.jpg', alt: 'Matilde na lua — a tocar guitarra entre eucaliptos', credit: JOAO },
  { src: '/images/matilde-na-lua-ao-vivo-publico.jpg', alt: 'Matilde na lua — ao vivo, a acenar ao público', credit: JOAO },
  { src: '/images/matilde-na-lua-scrabble.jpg', alt: 'Matilde na lua — Jogada em Scrabble', credit: BEATRIZ },
  { src: '/images/matilde-na-lua-concert-lights.png', alt: 'Concerto — luzes na plateia', credit: JOAO },
  { src: '/images/matilde-na-lua-behind-the-scenes.png', alt: 'Matilde na lua — bastidores', credit: BEATRIZ },
  { src: '/images/matilde-na-lua-piano-song.png', alt: 'Matilde na lua — piano', credit: JOAO },
  { src: '/images/matilde-na-lua-bilhar.jpg', alt: 'Matilde na lua — bilhar', credit: BEATRIZ },
];

// Entrance of the photos that are visible at first: one on mobile, two on tablet, three on desktop
const reveals = ['rv', 'md:rv [--d:0.15s]', 'lg:rv [--d:0.3s]'];

/** Horizontal movement, in pixels, that counts as a swipe */
const SWIPE_DISTANCE = 40;
/** On touch screens, how much of each side moves the gallery */
const TOUCH_EDGE = 0.3;
const AUTOPLAY_DELAY = 3000;

export default function HomeGaleria() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTablet = useMediaQuery('(min-width: 768px)');
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const visible = isDesktop ? 3 : isTablet ? 2 : 1;
  const slideCount = photos.length - visible + 1;

  // An object, so that every interaction restarts the autoplay, even if the slide stays the same
  const [position, setPosition] = useState({ slide: 0 });
  const slide = Math.min(position.slide, slideCount - 1);
  // Photo whose credit was opened with a tap
  const [tapped, setTapped] = useState<number | null>(null);

  // The autoplay waits for the gallery to be seen, so the entrance always shows the first photos
  const sectionRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const swiped = useRef(false);
  const pointerType = useRef('');

  const goTo = (next: number) => {
    setPosition({ slide: (next + slideCount) % slideCount });
    setTapped(null);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setSeen(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || reducedMotion) return;
    const timer = setTimeout(() => {
      setPosition({ slide: (slide + 1) % slideCount });
      setTapped(null);
    }, AUTOPLAY_DELAY);
    return () => clearTimeout(timer);
  }, [position, slide, slideCount, seen, reducedMotion]);

  const startDrag = (event: PointerEvent) => {
    pointerType.current = event.pointerType;
    dragStartX.current = event.clientX;
    swiped.current = false;
    setPosition({ slide }); // no automatic move in the middle of a swipe
  };
  const endDrag = (event: PointerEvent) => {
    if (dragStartX.current === null) return;
    const distance = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) {
      swiped.current = true;
      goTo(slide + (distance < 0 ? 1 : -1));
    }
  };
  const cancelDrag = () => {
    dragStartX.current = null;
  };

  const press = (event: MouseEvent<HTMLElement>) => {
    // A swipe also ends in a click, which must be ignored
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    const x = event.clientX / window.innerWidth;
    if (pointerType.current !== 'mouse' && x > TOUCH_EDGE && x < 1 - TOUCH_EDGE) {
      const photo = (event.target as Element).closest<HTMLElement>('[data-photo]');
      const index = photo ? Number(photo.dataset.photo) : null;
      setTapped((current) => (current === index ? null : index));
      return;
    }
    goTo(slide + (x < 0.5 ? -1 : 1));
  };

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="relative overflow-hidden [--visible:1] md:[--visible:2] lg:[--visible:3]"
    >
      <div
        onClick={press}
        onPointerDown={startDrag}
        onPointerUp={endDrag}
        onPointerCancel={cancelDrag}
        onPointerLeave={cancelDrag}
        className="flex cursor-pointer touch-pan-y select-none motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out"
        style={{ transform: `translateX(calc(${-slide} * 100% / var(--visible)))` }}
      >
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            data-photo={index}
            className={`group relative aspect-[1068/1602] w-[calc(100%/var(--visible))] shrink-0 ${reveals[index] ?? ''}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              draggable={false}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <figcaption
              className={`pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-black/0 px-4 pt-16 pb-10 text-right font-body font-light text-[11px] leading-4 text-beige group-hover:opacity-100 motion-safe:transition-opacity motion-safe:duration-350 ${
                tapped === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Fotografia: {photo.credit}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* The dots are also the keyboard controls */}
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2">
        {Array.from({ length: slideCount }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Slide ${index + 1}`}
            aria-current={index === slide}
            className={`h-2 w-2 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-beige ${
              index === slide ? 'bg-beige' : 'bg-beige/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
