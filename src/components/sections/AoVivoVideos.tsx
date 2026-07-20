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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {videoIds.map((id) => (
            <div key={id} className="aspect-video w-full overflow-hidden rounded">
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
