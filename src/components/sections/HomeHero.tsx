import { getImageProps } from 'next/image';

const alt = 'Matilde numa rocha na floresta, a escrever num caderno';

export default function HomeHero() {
  // Two different photos, so a <picture> lets the browser download only the one it needs.
  // The sizes account for object-cover: on tall screens the photo is wider than the viewport.
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: '/images/hero-desktop.jpg',
    alt,
    width: 2880,
    height: 1920,
    sizes: 'max(100vw, 150vh)',
  });
  const { props: mobile } = getImageProps({
    src: '/images/hero-mobile.jpg',
    alt,
    width: 2000,
    height: 3000,
    sizes: 'max(100vw, 67vh)',
    loading: 'eager',
    fetchPriority: 'high',
  });

  return (
    <section id="hero" className="relative h-svh w-full overflow-hidden">
      <picture>
        <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="max(100vw, 150vh)" />
        <img
          {...mobile}
          alt={alt}
          className="hero-photo absolute inset-0 h-full w-full object-cover object-center md:object-[center_35%] lg:object-center"
        />
      </picture>

      {/* Subtle beige overlay */}
      <div className="absolute inset-0 bg-beige/10" />

      {/* Title: top centre on mobile and tablet, bottom left on desktop */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-start gap-2 px-8 pt-[10svh] text-center md:px-16 lg:items-start lg:justify-end lg:gap-0 lg:pt-0 lg:pb-16 lg:text-left">
        <h1 className="hero-text [--d:0.3s] font-display text-beige leading-none text-6xl md:text-8xl lg:text-9xl">
          Matilde
        </h1>
        <p className="hero-text [--d:0.6s] font-heading text-pink uppercase tracking-[0.5em] font-bold text-xl md:text-3xl">
          NA LUA
        </p>
      </div>

      <p className="hero-text [--d:1.2s] absolute right-4 bottom-4 z-10 font-body font-light text-[11px] leading-4 text-beige [text-shadow:0_0_3px_rgb(51_45_44/0.9),0_0_10px_rgb(51_45_44/0.9)] md:right-6 md:bottom-6">
        Fotografia: João Coelhas
      </p>
    </section>
  );
}
