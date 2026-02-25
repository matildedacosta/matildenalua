import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/matilde-na-lua.JPG"
        alt="Matilde na Lua"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-center"
      />

      {/* Subtle beige overlay */}
      <div className="absolute inset-0 bg-beige/10" />

      {/*
        Title positioning:
        - Mobile: top-center — items-center + justify-start + pt to sit over Matilde's head
        - Tablet/Desktop (md+): center-left — items-start + justify-center
      */}
      <div className="absolute inset-0 flex flex-col z-10 px-8 md:px-16 items-center justify-start pt-[10vh] md:items-start md:justify-center md:pt-0">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-beige leading-none text-center md:text-left text-6xl sm:text-7xl md:text-8xl lg:text-9xl">
            Matilde
          </h1>
          <p className="font-heading text-pink uppercase tracking-[0.5em] font-bold text-center md:text-left text-xl sm:text-2xl md:text-3xl">
            NA LUA
          </p>
        </div>
      </div>
    </section>
  );
}
