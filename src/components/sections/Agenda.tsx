import Button from '@/components/ui/Button';

const year = 2026;

const concerts = [
  {
    date: '23 JAN.',
    venue: 'Centro Cultural de Carnide',
    city: 'Lisboa',
    ticketsUrl: undefined,
  },
  {
    date: '27 NOV.',
    venue: 'Espaço Bento Martins',
    city: 'Lisboa',
    ticketsUrl: undefined,
  },
];

export default function Agenda() {
  return (
    <section id="agenda" className="bg-beige py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-3 md:gap-4">
          <p className="font-heading text-dark-brown font-bold tracking-[0.2em] text-sm leading-normal md:text-base">
            {year}
          </p>

          <div className="flex flex-col border-t border-dashed border-dark-brown">
            {concerts.map((concert) => (
              <div
                key={`${concert.date} ${concert.venue}`}
                className="flex flex-col items-center gap-4 border-b border-dashed border-dark-brown py-6 text-center font-body text-black md:grid md:grid-cols-[1fr_3fr_1fr_auto] md:py-5 md:text-left lg:grid-cols-[1fr_2fr_1fr_auto]"
              >
                <span className="font-semibold text-sm md:text-base">{concert.date}</span>
                <div className="flex flex-col gap-1 md:contents">
                  <span className="font-semibold text-base md:text-lg">{concert.venue}</span>
                  <span className="font-light text-base md:text-lg">{concert.city}</span>
                </div>
                <Button label="Bilhetes" href={concert.ticketsUrl} disabled={!concert.ticketsUrl} />
              </div>
            ))}
          </div>
        </div>

        <p className="font-body text-dark-brown italic font-semibold text-center text-base md:text-lg">
          Mais concertos a anunciar em breve...
        </p>
      </div>
    </section>
  );
}
