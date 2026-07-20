export default function SpotifyArtist() {
  return (
    <section id="spotify" className="bg-dark-brown py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10 md:gap-12">
        <h2 className="font-heading text-pink uppercase tracking-[0.3em] font-bold text-2xl md:text-3xl text-center md:text-left">
          Ouve no Spotify
        </h2>

        <div className="w-full overflow-hidden rounded-xl">
          <iframe
            className="w-full"
            style={{ borderRadius: '12px' }}
            src="https://open.spotify.com/embed/artist/4z8er57f69lJJYTjl1xJX2?utm_source=generator"
            height={452}
            title="Matilde na lua no Spotify"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
