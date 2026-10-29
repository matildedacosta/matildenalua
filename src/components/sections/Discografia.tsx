'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';

const releases = [
  {
    title: 'Jogada',
    year: 2026,
    image: '/images/matilde-na-lua-jogada.jpg',
    // TODO: replace with the Jogada track link once it is live
    spotifyUrl: 'https://open.spotify.com/artist/4z8er57f69lJJYTjl1xJX2',
  },
  {
    title: '5kg',
    year: 2026,
    image: '/images/matilde-na-lua-5kg.jpg',
    spotifyUrl: 'https://open.spotify.com/track/1322ijm24KSwMrsZYpJwXv',
  },
  {
    title: 'Amar Assim',
    year: 2026,
    image: '/images/matilde-na-lua-amar-assim.jpeg',
    spotifyUrl: 'https://open.spotify.com/album/2sw1txgTtPk1SAh6SQpTtm',
  },
  {
    title: 'Fim do Mundo',
    year: 2024,
    image: '/images/matilde-na-lua-fim-do-mundo.png',
    spotifyUrl: 'https://open.spotify.com/album/3ZMVlSbkbtj151aWEHJeXO',
  },
  {
    title: 'Notas Musicais',
    year: 2022,
    image: '/images/matilde-na-lua-notas-musicais.png',
    spotifyUrl: 'https://open.spotify.com/album/3kQErDbdu07y9nVBbTagxB',
  },
  {
    title: 'My Social Awkwardness',
    year: 2021,
    image: '/images/matilde-na-lua-my-social-awkwardness.png',
    spotifyUrl: 'https://open.spotify.com/album/6C9vhqTYweALsfvL9fcNCy',
  },
];

function Arrow({
  direction,
  visible,
  onClick,
}: {
  direction: 'left' | 'right';
  visible: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'left' ? 'Anterior' : 'Seguinte'}
      tabIndex={visible ? 0 : -1}
      className={`absolute top-1/2 -translate-y-[calc(50%+0.875rem)] ${
        direction === 'left' ? '-left-5' : '-right-5'
      } z-10 flex items-center justify-center w-10 h-10 rounded-full bg-beige/60 backdrop-blur-sm text-dark-brown shadow-sm cursor-pointer transition-all duration-300 hover:bg-beige/85 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        width="18"
        height="18"
        aria-hidden="true"
        className={direction === 'left' ? 'rotate-180' : ''}
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </button>
  );
}

export default function Discografia() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 1);
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateArrows();
    track.addEventListener('scroll', updateArrows, { passive: true });
    const observer = new ResizeObserver(updateArrows);
    observer.observe(track);
    return () => {
      track.removeEventListener('scroll', updateArrows);
      observer.disconnect();
    };
  }, [updateArrows]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <section id="discografia" className="bg-dark-brown py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10 md:gap-12">
        <h2 className="font-heading text-pink uppercase tracking-[0.3em] font-bold text-2xl md:text-3xl text-center md:text-left">
          Discografia
        </h2>

        <div className="relative">
          <Arrow direction="left" visible={canScrollLeft} onClick={() => scrollByPage(-1)} />
          <Arrow direction="right" visible={canScrollRight} onClick={() => scrollByPage(1)} />

          <div
            ref={trackRef}
            className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {releases.map((release) => (
              <a
                key={release.title}
                href={release.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="snap-start shrink-0 w-[calc((100%-1rem)/2)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-6rem)/5)] flex flex-col items-center gap-3 cursor-pointer"
              >
                <div className="w-full aspect-square relative overflow-hidden">
                  <Image
                    src={release.image}
                    alt={`${release.title} — Matilde na lua`}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-body text-beige text-sm md:text-base text-center">
                  {release.title} ({release.year})
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
