import Image from 'next/image';
// import Button from '@/components/ui/Button'; // hidden for now — used by the "saber mais" button below

const platformLinks = [
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/album/7aOYTzWBGOKV8VcOJZzVTY',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    ),
  },
  {
    label: 'Apple Music',
    href: 'https://music.apple.com/pt/album/jogada-single/6820840907',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        fill="none"
        overflow="visible"
        aria-hidden="true"
      >
        <path
          d="M 28 0 L 28 19.431 C 28.008 21.854 26.495 23.991 24.29 24.672 C 22.085 25.352 19.719 24.412 18.488 22.366 C 17.256 20.32 17.456 17.662 18.978 15.846 C 20.5 14.031 22.977 13.496 25.053 14.534 L 25.053 6.218 L 10.316 9.327 L 10.316 22.54 C 10.324 24.963 8.811 27.1 6.606 27.781 C 4.401 28.461 2.035 27.521 0.804 25.475 C -0.428 23.429 -0.228 20.771 1.294 18.955 C 2.816 17.14 5.293 16.605 7.368 17.643 L 7.368 3.109 Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/watch?v=YFPrO5yRUdo',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        width="28"
        height="28"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Destaque() {
  return (
    <section id="destaque" className="bg-dark-brown py-12 md:py-12 px-8 md:px-16 lg:px-24">
      <div id="destaque-row" className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 w-full max-w-4xl mx-auto">
        <div id="destaque-album-cover" className="w-[300px] shrink-0">
          <Image
            src="/images/matilde-na-lua-jogada.jpg"
            alt="Jogada — Matilde na Lua"
            width={500}
            height={500}
            className="w-full aspect-square object-cover"
          />
        </div>

        <div id="destaque-text-column" className="flex flex-col gap-6 text-center md:text-left">
          <h2 className="font-heading text-pink uppercase tracking-[0.3em] font-bold text-2xl md:text-2xl lg:text-3xl">
            JÁ DISPONÍVEL
          </h2>

          <div id="destaque-body-text" className="flex flex-col gap-3 font-body text-base md:text-lg leading-relaxed">
            <p className="font-semibold text-beige">
              &ldquo;Jogada&rdquo;, já disponível nas plataformas digitais 🃏
            </p>
            <p className="text-white">Encontra a tua carta. Ganha a Jogada.</p>
          </div>

          <div id="destaque-icons-and-button" className="flex flex-col items-center gap-8 md:gap-4 w-full md:flex-row md:items-center md:justify-start">
            <div id="destaque-platform-icons" className="flex items-center gap-6 justify-center md:justify-start">
              {platformLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-beige cursor-pointer transition-colors duration-300 hover:text-pink"
                >
                  {link.icon}
                </a>
              ))}
            </div>
            {/* Hidden for now — restore when needed.
            <Button
              label="saber mais"
              href="https://amar-assim.matildenalua.com/"
              variant="outline"
              colorScheme="beige"
              size="sm"
            /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
