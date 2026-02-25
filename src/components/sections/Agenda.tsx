import Button from '@/components/ui/Button';

const concerts = [
  {
    date: '23 JAN.',
    venue: 'Centro Cultural de Carnide',
    ticketsUrl: undefined,
  },
];

export default function Agenda() {
  return (
    <section id="agenda" className="bg-beige py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col">
          {concerts.map((concert, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center gap-4 py-6 border-t border-dashed border-dark-brown md:flex-row md:justify-between md:text-left md:py-5 ${
                index === concerts.length - 1 ? 'border-b' : ''
              }`}
            >
              <span className="font-body text-black font-semibold text-sm md:text-base">
                {concert.date}
              </span>
              <span className="font-body text-black font-semibold text-base md:text-lg">
                {concert.venue}
              </span>
              <Button label="Bilhetes" href={concert.ticketsUrl} disabled={!concert.ticketsUrl} />
            </div>
          ))}
        </div>

        <p className="font-body text-dark-brown italic font-semibold text-center text-base md:text-lg">
          Mais concertos a anunciar em breve...
        </p>
      </div>
    </section>
  );
}
