import Image from 'next/image';

const releases = [
  {
    title: '5 kg',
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

export default function Discografia() {
  return (
    <section id="discografia" className="bg-dark-brown py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10 md:gap-12">
        <h2 className="font-heading text-pink uppercase tracking-[0.3em] font-bold text-2xl md:text-3xl text-center md:text-left">
          Discografia
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {releases.map((release) => (
            <a
              key={release.title}
              href={release.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 cursor-pointer"
            >
              <div className="w-full max-w-[200px] md:max-w-[250px] aspect-square relative overflow-hidden">
                <Image
                  src={release.image}
                  alt={`${release.title} — Matilde na lua`}
                  fill
                  sizes="250px"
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
    </section>
  );
}
