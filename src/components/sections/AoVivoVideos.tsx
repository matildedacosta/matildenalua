const videos = [
  { id: 'evPwBXT8MQI', title: 'Aguardo (Original)', venue: 'Centro Cultural de Carnide, 2026' },
  { id: 'CBMlK6qFFuE', title: 'Fim do Mundo (Original)', venue: 'Centro Cultural de Carnide, 2026' },
  { id: 'qNFlQEnShD4', title: 'Jogada (Original)', venue: 'Centro Cultural de Carnide, 2026' },
  { id: 'KfytT0M5eYE', title: 'Fim do Mundo (Original)', venue: 'Hotel Turim Avenida da Liberdade, 2025' },
  { id: '9Wr-YoaYR-k', title: 'A Gente Vai Continuar (Jorge Palma)', venue: 'Londres, 2019' },
  { id: 'LCW94x22Fqs', title: 'Dançar Sem Ti (Original)', venue: 'Londres, 2019' },
];

export default function AoVivoVideos() {
  return (
    <section id="ao-vivo-videos" className="bg-beige pt-8 md:pt-10 pb-12 md:pb-16 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-6 md:gap-8">
        <h2 className="font-heading text-dark-brown uppercase tracking-[0.3em] font-semibold text-2xl md:text-3xl text-center md:text-left">
          Ao vivo...
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
          {videos.map((v) => (
            <div key={v.id} className="flex flex-col gap-2">
              <div className="aspect-[9/16] w-full overflow-hidden rounded">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={`Matilde na lua — ${v.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="text-center md:text-left">
                <p className="font-heading text-dark-brown text-[11px] md:text-sm leading-tight font-medium">
                  {v.title}
                </p>
                <p className="font-body text-dark-brown/70 text-[10px] md:text-xs leading-tight mt-0.5">
                  {v.venue}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
