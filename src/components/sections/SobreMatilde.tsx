import type { CSSProperties } from 'react';

// The entrance animation is only for the home page; /ao-vivo uses this section without it.
export default function SobreMatilde({ isHome = false }: { isHome?: boolean }) {
  const reveal = (delay: number) =>
    isHome ? { className: 'rv', style: { '--d': `${delay}s` } as CSSProperties } : {};

  return (
    <section id="sobre" className="bg-beige py-16 md:py-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col gap-8 md:gap-10">
        <h2
          className={`font-heading text-dark-brown uppercase tracking-[0.3em] font-semibold text-2xl md:text-3xl text-center md:text-left${isHome ? ' rv' : ''}`}
        >
          NA LUA...
        </h2>

        <div className="flex flex-col gap-6 font-body text-black text-justify text-base md:text-lg leading-relaxed">
          <p {...reveal(0.1)}>
            Cantora e compositora portuguesa, nasceu em Moçambique e cresceu em Setúbal.{' '}
            <span className="font-semibold">
              Desde cedo encontrou na música uma forma de expressão
            </span>{' '}
            - primeiro a cantar e a inventar melodias, mais tarde a escrever canções, uma paixão que
            descobriu aos 15 anos e mais tarde perseguiu com tudo quando decidiu ir estudar música
            para Londres.
          </p>

          <p {...reveal(0.18)}>
            Já de volta a Portugal, hoje o seu trabalho vive no território do pop emocional, onde a
            letra assume sempre o protagonismo. Para Matilde, escrever é um ato visceral:{' '}
            <span className="font-semibold">traduz emoções para canções</span>, guiada tanto pela
            técnica que foi desenvolvendo ao longo dos últimos anos como pelo seu gut feeling, essa
            certeza íntima de quando uma canção encontrou a sua forma final. As suas referências -
            Jorge Palma, Carolina Deslandes, Lizzy McAlpine, Taylor Swift ou NF - refletem-se
            sobretudo na autenticidade e força narrativa que imprime às suas histórias.
          </p>

          <p {...reveal(0.26)}>
            Após vários anos dedicados ao estudo da música e a um trabalho consistente de composição
            e escrita de canções,{' '}
            <span className="font-semibold">
              a Matilde iniciou este ano uma nova etapa da sua carreira artística
            </span>
            . Em janeiro lançou o single &ldquo;Amar Assim&rdquo;, seguindo-se, pouco depois, um{' '}
            <span className="font-semibold">
              concerto de apresentação no Centro Cultural de Carnide
            </span>
            , em Lisboa, que foi <span className="font-semibold">muito bem recebido</span> pelo
            público.
          </p>

          <p {...reveal(0.34)}>
            <span className="font-semibold">
              Em maio lançou o single &ldquo;5 kg&rdquo;, cuja antestreia aconteceu no programa
              Posto de Escuta, da Antena 1, com João Pedro Bandeira.
            </span>{' '}
            O tema foi ainda divulgado na CM Rádio e em várias rádios locais, entre as quais a Gilão
            FM (Faro), a Torres Novas FM (Entroncamento) e a Rádio Lagoa (Ponta Delgada).
          </p>

          <p {...reveal(0.42)}>
            Agora, edita &ldquo;<span className="font-semibold">Jogada</span>&rdquo;, um tema{' '}
            <span className="font-semibold">composto e produzido pela própria</span> artista. É
            mais um passo na exploração das várias dimensões da música, sem perder de vista aquilo
            que a define: traduzir emoções em canções. Com uma{' '}
            <span className="font-semibold">batida contagiante e melodias que ficam no ouvido</span>
            , &ldquo;Jogada&rdquo; é daquelas canções difíceis de tirar da cabeça.
          </p>

          <p {...reveal(0.5)}>
            <span className="font-semibold">
              Matilde na lua promete chegar aos ouvidos dos portugueses, encontrando nas suas
              canções as traduções para as emoções que sentem.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
