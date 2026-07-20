const videoIds = [
  'evPwBXT8MQI',
  'CBMlK6qFFuE',
  'qNFlQEnShD4',
  'KfytT0M5eYE',
  '9Wr-YoaYR-k',
  'LCW94x22Fqs',
];

export default function AoVivoVideos() {
  return (
    <section id="ao-vivo-videos" className="bg-beige py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10 md:gap-12">
        <h2 className="font-heading text-dark-brown uppercase tracking-[0.3em] font-semibold text-2xl md:text-3xl text-center md:text-left">
          Ao vivo...
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {videoIds.map((id) => (
            <div key={id} className="aspect-[9/16] w-full overflow-hidden rounded">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title="Matilde na lua — ao vivo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
