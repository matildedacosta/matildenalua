'use client';

import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import Image from 'next/image';
import { AppleMusicIcon, SpotifyIcon, YouTubeIcon } from '@/components/ui/PlatformIcons';

interface Credit {
  label: string;
  name: string;
}

interface Release {
  title: string;
  /** Font size of the title on the back of the cover, so the longer ones fit */
  titleSize: string;
  year: number;
  type: 'Single' | 'EP';
  image: string;
  /** One entry per line; a line can hold two short credits side by side */
  credits: Credit[][];
  spotifyUrl: string;
  appleMusicUrl: string;
  youtubeUrl?: string;
}

const shortTitle = 'text-[28px] md:text-[38px] lg:text-[44px]';
const mediumTitle = 'text-[21px] md:text-[29px] lg:text-[44px]';
const longTitle = 'text-[17px] md:text-[23px] lg:text-[28px]';

const releases: Release[] = [
  {
    title: 'Jogada',
    titleSize: shortTitle,
    year: 2026,
    type: 'Single',
    image: '/images/matilde-na-lua-jogada.jpg',
    credits: [
      [{ label: 'Letra e música', name: 'Matilde na lua' }],
      [{ label: 'Produção', name: 'Matilde na lua' }],
      [{ label: 'Mistura e masterização', name: 'Miguel A. Bastos' }],
      [{ label: 'Capa', name: 'Stories by Beatriz' }],
    ],
    spotifyUrl: 'https://open.spotify.com/album/7aOYTzWBGOKV8VcOJZzVTY',
    appleMusicUrl: 'https://music.apple.com/pt/album/jogada-single/6820840907',
    youtubeUrl: 'https://www.youtube.com/watch?v=YFPrO5yRUdo',
  },
  {
    title: '5kg',
    titleSize: shortTitle,
    year: 2026,
    type: 'Single',
    image: '/images/matilde-na-lua-5kg.jpg',
    credits: [
      [{ label: 'Letra', name: 'Matilde na lua' }],
      [{ label: 'Música', name: 'Matilde na lua e miguele' }],
      [{ label: 'Produção', name: 'miguele' }],
      [{ label: 'Mistura e masterização', name: 'Choro' }],
      [{ label: 'Capa', name: 'Stories by Beatriz' }],
    ],
    spotifyUrl: 'https://open.spotify.com/track/1322ijm24KSwMrsZYpJwXv',
    appleMusicUrl: 'https://music.apple.com/pt/song/5kg/1894083134',
    youtubeUrl: 'https://www.youtube.com/watch?v=0EqxS-XHcQE',
  },
  {
    title: 'Amar Assim',
    titleSize: shortTitle,
    year: 2026,
    type: 'Single',
    image: '/images/matilde-na-lua-amar-assim.jpeg',
    credits: [
      [{ label: 'Letra', name: 'Matilde na lua' }],
      [{ label: 'Música', name: 'Matilde na lua e Afonso Marques' }],
      [{ label: 'Produção', name: 'Afonso Marques' }],
      [{ label: 'Mistura e masterização', name: 'Afonso Marques' }],
      [{ label: 'Capa', name: 'Stories by Beatriz' }],
    ],
    spotifyUrl: 'https://open.spotify.com/album/2sw1txgTtPk1SAh6SQpTtm',
    appleMusicUrl: 'https://music.apple.com/pt/song/amar-assim/1856426404',
    youtubeUrl: 'https://www.youtube.com/watch?v=W-fMQ1QvgC8',
  },
  {
    title: 'Fim do Mundo',
    titleSize: mediumTitle,
    year: 2024,
    type: 'Single',
    image: '/images/matilde-na-lua-fim-do-mundo.png',
    credits: [
      [{ label: 'Letra e música', name: 'Matilde na lua' }],
      [{ label: 'Produção', name: 'Matilde na lua, DØR e Jonny Abbey' }],
      [
        { label: 'Mistura', name: 'Lucas Mirovski' },
        { label: 'Masterização', name: 'DØR' },
      ],
      [
        { label: 'Capa', name: 'Beja Design' },
        { label: 'Videoclipe', name: 'JaguarTeeth' },
      ],
    ],
    spotifyUrl: 'https://open.spotify.com/album/3ZMVlSbkbtj151aWEHJeXO',
    appleMusicUrl: 'https://music.apple.com/pt/album/fim-do-mundo-single/1764024598',
    youtubeUrl: 'https://www.youtube.com/watch?v=tikqNRrJKe8',
  },
  {
    title: 'Notas Musicais',
    titleSize: mediumTitle,
    year: 2022,
    type: 'Single',
    image: '/images/matilde-na-lua-notas-musicais.png',
    credits: [
      [{ label: 'Letra e música', name: 'Matilde na lua' }],
      [{ label: 'Produção', name: 'Matilde na lua' }],
      [{ label: 'Mistura e masterização', name: 'Matilde na lua' }],
      [{ label: 'Capa', name: 'RGBored' }],
    ],
    spotifyUrl: 'https://open.spotify.com/album/3kQErDbdu07y9nVBbTagxB',
    appleMusicUrl: 'https://music.apple.com/pt/song/notas-musicais/1619520895',
    youtubeUrl: 'https://www.youtube.com/watch?v=z_EUZLp5cvQ',
  },
  {
    title: 'My Social Awkwardness',
    titleSize: longTitle,
    year: 2021,
    type: 'EP',
    image: '/images/matilde-na-lua-my-social-awkwardness.png',
    credits: [
      [{ label: 'Letra', name: 'Matilde na lua' }],
      [{ label: 'Música', name: 'Matilde na lua e Francisco Parada' }],
      [{ label: 'Produção', name: 'Manny Talvez e Matilde na lua' }],
      [{ label: 'Mistura e masterização', name: 'Dario Scotti' }],
      [{ label: 'Capa', name: 'Beja Design' }],
    ],
    spotifyUrl: 'https://open.spotify.com/album/6C9vhqTYweALsfvL9fcNCy',
    appleMusicUrl: 'https://music.apple.com/pt/album/my-social-awkwardness-ep/1548141679',
  },
];

/** Horizontal movement, in pixels, that counts as a swipe */
const SWIPE_DISTANCE = 40;

// Look of a cover by its distance from the current one (0). The furthest one is hidden.
const positions = [
  { x: '0px', scale: 1, shade: 0 },
  { x: 'var(--near)', scale: 0.7, shade: 0.25 },
  { x: 'var(--far)', scale: 0.52, shade: 0.5 },
  { x: '0px', scale: 0.4, shade: 0.5 },
];

const coverFace =
  'absolute inset-0 overflow-hidden rounded shadow-[0_24px_56px_rgb(20_10_8/0.45)] backface-hidden';

function platformLinks(release: Release) {
  return [
    { label: 'Spotify', href: release.spotifyUrl, Icon: SpotifyIcon },
    { label: 'Apple Music', href: release.appleMusicUrl, Icon: AppleMusicIcon },
    { label: 'YouTube', href: release.youtubeUrl, Icon: YouTubeIcon },
  ].filter((link) => link.href);
}

function CoverBack({ release }: { release: Release }) {
  // Five lines need a slightly tighter setting to fit in the cover
  const dense = release.credits.length > 4;

  return (
    <div className="flex h-full flex-col justify-between bg-beige p-5 text-dark-brown md:p-7 lg:p-8">
      <div className="flex flex-col gap-[3px] md:gap-1.5">
        <h3 className={`font-display leading-[1.15] ${release.titleSize}`}>{release.title}</h3>
        <p className="font-heading font-bold uppercase tracking-[0.2em] leading-[1.35] text-[10px] md:text-[11px] lg:text-[12px]">
          {release.type}
        </p>
      </div>
      <div
        className={`flex flex-col ${dense ? 'gap-1 md:gap-1.5 lg:gap-2.5' : 'gap-[7px] md:gap-[11px] lg:gap-3.5'}`}
      >
        {release.credits.map((line) => (
          <div key={line[0].label} className="flex gap-4">
            {line.map(({ label, name }) => (
              <p key={label} className="flex min-w-0 flex-1 flex-col gap-px leading-[1.35]">
                <span
                  className={`font-heading font-bold uppercase tracking-[0.05em] md:text-[11px] lg:text-[12px] ${dense ? 'text-[9px]' : 'text-[10px]'}`}
                >
                  {label}
                </span>
                <span
                  className={`font-body font-semibold text-black lg:text-[16px] ${dense ? 'text-[12px] md:text-[14px]' : 'text-[13px] md:text-[15px]'}`}
                >
                  {name}
                </span>
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Arrow({
  direction,
  onClick,
}: {
  direction: 'left' | 'right';
  onClick: (event: MouseEvent) => void;
}) {
  const isLeft = direction === 'left';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? 'Single anterior' : 'Single seguinte'}
      className={`group absolute -inset-y-6 z-6 flex w-16 items-center from-dark-brown from-20% to-dark-brown/0 px-2 text-beige cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-6 focus-visible:outline-beige md:w-28 md:from-25% md:px-5 lg:w-42 lg:px-9 ${
        isLeft ? 'left-0 justify-start bg-linear-to-r' : 'right-0 justify-end bg-linear-to-l'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`block h-7 w-7 shrink-0 opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100 md:h-8 md:w-8 lg:h-9 lg:w-9 motion-safe:transition-[opacity,translate] motion-safe:duration-250 ${
          isLeft ? 'motion-safe:group-hover:-translate-x-1' : 'motion-safe:group-hover:translate-x-1'
        }`}
      >
        <path d={isLeft ? 'M14 4l-7 8 7 8' : 'M10 4l7 8-7 8'} />
      </svg>
    </button>
  );
}

export default function Discografia() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const swiped = useRef(false);
  const pointerType = useRef('');

  const turn = (steps: number) => {
    setCurrent((index) => (index + steps + releases.length) % releases.length);
    setFlipped(false);
  };

  const startDrag = (event: PointerEvent) => {
    pointerType.current = event.pointerType;
    dragStartX.current = event.clientX;
    swiped.current = false;
  };
  const endDrag = (event: PointerEvent) => {
    if (dragStartX.current === null) return;
    const distance = event.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) {
      swiped.current = true;
      turn(distance < 0 ? 1 : -1);
    }
  };
  const cancelDrag = () => {
    dragStartX.current = null;
  };

  // A swipe also ends in a click, which must be ignored. Keyboard clicks have detail 0.
  const isEndOfSwipe = (event: MouseEvent) => {
    const ignore = swiped.current && event.detail !== 0;
    swiped.current = false;
    return ignore;
  };

  const pressCover = (event: MouseEvent, offset: number) => {
    if (isEndOfSwipe(event)) return;
    if (offset !== 0) turn(offset);
    // The mouse already flips the cover on hover; touch and keyboard flip it on press
    else if (event.detail === 0 || pointerType.current !== 'mouse') setFlipped((value) => !value);
  };

  return (
    <section
      id="discografia"
      className="overflow-hidden bg-dark-brown py-16 md:py-24 [--cover:264px] [--near:228px] [--far:380px] md:[--cover:340px] md:[--near:300px] md:[--far:470px] lg:[--cover:400px] lg:[--near:390px] lg:[--far:655px]"
    >
      <div className="flex flex-col gap-10 md:gap-14">
        <h2 className="rv px-8 font-heading text-pink uppercase tracking-[0.3em] font-bold text-2xl text-center md:px-16 md:text-3xl md:text-left lg:px-24">
          Discografia
        </h2>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-7 md:gap-8">
            <div
              role="group"
              aria-label="Singles"
              onPointerDown={startDrag}
              onPointerUp={endDrag}
              onPointerCancel={cancelDrag}
              onPointerLeave={cancelDrag}
              className="rv [--d:0.15s] relative h-(--cover) touch-pan-y select-none"
            >
              {releases.map((release, index) => {
                // Shortest way round the loop: negative is to the left, positive to the right
                let offset = (index - current + releases.length) % releases.length;
                if (offset > releases.length / 2) offset -= releases.length;
                const distance = Math.abs(offset);
                const { x, scale, shade } = positions[distance];
                const isCurrent = offset === 0;
                const isFlipped = isCurrent && flipped;
                const isHidden = distance === positions.length - 1;

                return (
                  <div
                    key={release.title}
                    aria-hidden={!isCurrent}
                    onPointerEnter={(event) => {
                      if (isCurrent && event.pointerType === 'mouse' && dragStartX.current === null)
                        setFlipped(true);
                    }}
                    onPointerLeave={(event) => {
                      if (isCurrent && event.pointerType === 'mouse') setFlipped(false);
                    }}
                    className="absolute top-0 left-[calc(50%-var(--cover)/2)] h-(--cover) w-(--cover) perspective-[1400px] motion-safe:[transition:transform_0.7s_cubic-bezier(0.3,0.7,0.2,1),opacity_0.5s_ease]"
                    style={{
                      transform: `translateX(calc(${x} * ${Math.sign(offset)})) scale(${scale})`,
                      zIndex: 4 - distance,
                      opacity: isHidden ? 0 : 1,
                      pointerEvents: isHidden ? 'none' : 'auto',
                    }}
                  >
                    <div
                      className="absolute inset-0 transform-3d motion-safe:[transition:transform_0.8s_cubic-bezier(0.45,0.05,0.2,1)]"
                      style={{ transform: `rotateY(${isFlipped ? 180 : 0}deg)` }}
                    >
                      <div className={coverFace}>
                        {/* The sharp cover fades out over a blurred copy, as blur itself is slow to animate */}
                        <Image
                          src={release.image}
                          alt=""
                          fill
                          draggable={false}
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 340px, 264px"
                          className="object-cover blur-[4px] [transform:scale(1.08)] md:blur-[6px] lg:blur-[7px]"
                        />
                        <Image
                          src={release.image}
                          alt={`${release.title} — Matilde na lua`}
                          fill
                          draggable={false}
                          sizes="(min-width: 1024px) 400px, (min-width: 768px) 340px, 264px"
                          className="object-cover motion-safe:transition-opacity motion-safe:duration-500"
                          style={{ opacity: isCurrent ? 1 : 0 }}
                        />
                        <div
                          className="absolute inset-0 bg-dark-brown motion-safe:transition-opacity motion-safe:duration-500"
                          style={{ opacity: shade }}
                        />
                      </div>
                      <div
                        aria-hidden={!isFlipped}
                        className={`${coverFace} [transform:rotateY(180deg)]`}
                      >
                        <CoverBack release={release} />
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`${release.title}: ver créditos`}
                      aria-expanded={isFlipped}
                      tabIndex={isCurrent ? 0 : -1}
                      onClick={(event) => pressCover(event, offset)}
                      className="absolute inset-0 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beige"
                    />
                  </div>
                );
              })}

              <Arrow direction="left" onClick={(event) => !isEndOfSwipe(event) && turn(-1)} />
              <Arrow direction="right" onClick={(event) => !isEndOfSwipe(event) && turn(1)} />
            </div>

            {/* The captions share one grid cell, so the height never changes */}
            <div className="rv [--d:0.35s] grid items-center justify-items-center">
              {releases.map((release, index) => {
                const name = `${release.title} (${release.year})`;
                const isCurrent = index === current;

                return (
                  <div
                    key={release.title}
                    aria-hidden={!isCurrent}
                    className={`col-start-1 row-start-1 flex flex-col items-center text-beige motion-safe:transition-[opacity,visibility] motion-safe:duration-250 ${
                      isCurrent ? 'visible opacity-100' : 'invisible opacity-0'
                    }`}
                  >
                    <p className="font-body font-semibold whitespace-nowrap leading-[1.4] text-[17px] md:text-[20px]">
                      {name}
                    </p>
                    <div className="flex items-center">
                      {platformLinks(release).map(({ label, href, Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${name} — ${label}`}
                          className="flex h-11 w-[38px] items-center justify-center cursor-pointer transition-opacity duration-200 hover:opacity-70"
                        >
                          <Icon className="block h-[22px] w-[22px] md:h-5 md:w-5" />
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="rv [--d:0.5s] font-body font-light text-beige text-center text-sm leading-normal">
            Vira a capa para saber mais
          </p>
        </div>
      </div>
    </section>
  );
}
