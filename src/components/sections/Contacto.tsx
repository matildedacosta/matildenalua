const EMAIL = 'matilde.artistmanagement@gmail.com';

export default function Contacto() {
  return (
    <section id="contacto" className="bg-beige py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-dark-brown uppercase tracking-[0.3em] font-semibold text-2xl md:text-3xl">
          Contacto
        </h2>

        <p className="font-body text-black text-base md:text-lg">
          Booking &amp; management
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="font-body font-semibold text-dark-brown text-lg md:text-xl underline underline-offset-4 decoration-pink hover:text-pink transition-colors duration-200 cursor-pointer break-all"
        >
          {EMAIL}
        </a>
      </div>
    </section>
  );
}
