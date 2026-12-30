'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { AppleMusicIcon, SpotifyIcon, YouTubeIcon } from '@/components/ui/PlatformIcons';
import { usePlayOnView } from '@/hooks/usePlayOnView';

// The wide layout only fits from 1400px (87.5rem). Below that the cards would cover the text,
// so smaller desktops use the stacked tablet layout.

const platformLinks = [
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/album/7aOYTzWBGOKV8VcOJZzVTY',
    Icon: SpotifyIcon,
    delay: '[--d:0.42s] min-[87.5rem]:[--d:1.8s]',
  },
  {
    label: 'Apple Music',
    href: 'https://music.apple.com/pt/album/jogada-single/6820840907',
    Icon: AppleMusicIcon,
    delay: '[--d:0.52s] min-[87.5rem]:[--d:1.9s]',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/watch?v=YFPrO5yRUdo',
    Icon: YouTubeIcon,
    delay: '[--d:0.62s] min-[87.5rem]:[--d:2s]',
  },
];

// Card measurements at each size. The keyframes in globals.css use them too.
const cardSizes = [
  '[--card-w:196px] [--card-h:277px] [--card-r:11px] [--card-x:96px] [--card-lift:-28px] [--card-over:7px]',
  'md:[--card-w:300px] md:[--card-h:424px] md:[--card-r:16px] md:[--card-x:196px] md:[--card-lift:-40px] md:[--card-over:14px]',
  'min-[87.5rem]:[--card-w:310px] min-[87.5rem]:[--card-h:439px] min-[87.5rem]:[--card-r:17px] min-[87.5rem]:[--card-x:250px] min-[87.5rem]:[--card-lift:-44px] min-[87.5rem]:[--card-over:18px]',
  '[--deal:0.6s] min-[87.5rem]:[--deal:0.35s]',
].join(' ');

const card = 'absolute h-(--card-h) w-(--card-w)';
const cardFace =
  'rounded-(--card-r) shadow-[0_12px_32px_rgb(51_45_44/0.28)] overflow-hidden';
const sideCard = `${card} ${cardFace} top-[394px] md:top-[560px] min-[87.5rem]:top-[424px] object-cover`;

function VerticalTitle({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute flex flex-col items-center font-display text-beige leading-[1.24] text-[7.8px] md:text-[12px] min-[87.5rem]:text-[12.4px] ${className}`}
    >
      {[...'JOGADA'].map((letter, index) => (
        <span key={index}>{letter}</span>
      ))}
    </span>
  );
}

export default function Destaque() {
  const sectionRef = useRef<HTMLElement>(null);
  const dealCards = usePlayOnView(sectionRef, '[class*="jg-"]', 0.35);

  return (
    <section
      id="destaque"
      ref={sectionRef}
      className={`relative h-[736px] overflow-hidden bg-pink px-6 pt-14 md:h-[1000px] md:pt-18 min-[87.5rem]:h-[836px] min-[87.5rem]:p-0 ${cardSizes}`}
    >
      {/* Texture behind the title and the cards */}
      <div aria-hidden="true" className="grain-beige pointer-events-none absolute inset-0 opacity-45" />

      {/* Stacked and centred by default; on wide screens each block is placed around the cards */}
      <div className="relative flex flex-col items-center gap-5 text-center min-[87.5rem]:contents">
        <div className="min-[87.5rem]:absolute min-[87.5rem]:bottom-18 min-[87.5rem]:left-16 min-[87.5rem]:flex min-[87.5rem]:w-[250px] min-[87.5rem]:flex-col min-[87.5rem]:gap-4 min-[87.5rem]:text-left">
          <h2 className="jg-fade min-[87.5rem]:[--d:1.5s] font-heading text-dark-brown uppercase tracking-[0.3em] font-bold leading-[1.2] text-[18px] md:text-[24px] min-[87.5rem]:text-[20px]">
            Já disponível
          </h2>
          <p className="jg-fade [--d:1.6s] hidden font-body font-semibold text-black text-lg leading-normal min-[87.5rem]:block">
            Nas plataformas digitais
          </p>
        </div>

        <p className="jg-rise [--d:0.12s] min-[87.5rem]:[--d:0s] font-display text-dark-brown leading-none whitespace-nowrap pt-4 text-[88px] md:pt-9 md:text-[190px] min-[87.5rem]:absolute min-[87.5rem]:inset-x-0 min-[87.5rem]:top-28 min-[87.5rem]:pt-0 min-[87.5rem]:text-center min-[87.5rem]:text-[280px]">
          Jogada
        </p>

        <div className="contents min-[87.5rem]:absolute min-[87.5rem]:right-16 min-[87.5rem]:bottom-18 min-[87.5rem]:flex min-[87.5rem]:w-[250px] min-[87.5rem]:flex-col min-[87.5rem]:items-end min-[87.5rem]:gap-6 min-[87.5rem]:text-right">
          <p className="jg-fade [--d:0.3s] min-[87.5rem]:[--d:1.7s] font-body font-semibold text-black whitespace-nowrap leading-relaxed pt-3.5 text-[16px] md:pt-8 md:text-[18px] min-[87.5rem]:pt-0 min-[87.5rem]:leading-normal">
            Encontra a tua carta. <br className="hidden min-[87.5rem]:inline" />
            Ganha a Jogada.
          </p>
          <div className="flex items-center justify-center gap-6">
            {platformLinks.map(({ label, href, Icon, delay }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`jg-fade ${delay} text-dark-brown cursor-pointer transition-opacity duration-200 hover:opacity-70`}
              >
                <Icon className="block h-7 w-7 md:h-8 md:w-8" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/*
        Loaded up front, so no card is missing when they are dealt.
        The cards are tilted with `transform`, not with Tailwind's rotate classes: the animations
        use the `translate` and `rotate` properties on the same elements.
      */}
      <Image
        src="/images/jogada-carta-bege.jpg"
        alt="Carta Jogada bege com uma lua ao centro"
        width={760}
        height={1075}
        loading="eager"
        sizes="(min-width: 768px) 310px, 196px"
        className={`${sideCard} jg-left left-[calc(50%-var(--card-x)-var(--card-w)/2)] z-1 [transform:rotate(-13deg)]`}
      />
      <Image
        src="/images/jogada-carta-verde.jpg"
        alt="Carta Jogada verde com uma lua ao centro"
        width={760}
        height={1086}
        loading="eager"
        sizes="(min-width: 768px) 310px, 196px"
        className={`${sideCard} jg-right left-[calc(50%+var(--card-x)-var(--card-w)/2)] z-2 [transform:rotate(13deg)]`}
      />

      <div
        className={`${card} jg-drop top-[366px] md:top-[520px] min-[87.5rem]:top-[380px] left-[calc(50%-var(--card-w)/2)] z-3 [transform:rotate(-2deg)] perspective-[1400px]`}
      >
        <div className="jg-flip absolute inset-0 transform-3d">
          <div className={`${cardFace} absolute inset-0 backface-hidden`}>
            <Image
              src="/images/matilde-na-lua-jogada.jpg"
              alt="Capa do single Jogada"
              fill
              loading="eager"
              sizes="(min-width: 768px) 439px, 277px"
              className="object-cover object-[40.6%_50%]"
            />
            <VerticalTitle className="top-3 left-3 md:top-[18px] md:left-[18px] min-[87.5rem]:top-[19px] min-[87.5rem]:left-[19px]" />
            <VerticalTitle className="right-3 bottom-3 md:right-[18px] md:bottom-[18px] min-[87.5rem]:right-[19px] min-[87.5rem]:bottom-[19px]" />
          </div>
          <div
            aria-hidden="true"
            className={`${cardFace} absolute inset-0 backface-hidden [transform:rotateY(180deg)]`}
          >
            <Image
              src="/images/jogada-carta-costas.jpg"
              alt=""
              fill
              loading="eager"
              sizes="(min-width: 768px) 310px, 196px"
              className="object-cover"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={dealCards}
          aria-label="Voltar a dar as cartas"
          className="absolute inset-0 z-2 cursor-pointer rounded-(--card-r)"
        />
      </div>
    </section>
  );
}
