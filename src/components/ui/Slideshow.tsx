'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface SlideImage {
  src: string;
  alt: string;
}

interface SlideshowProps {
  images: SlideImage[];
  height?: number;
}

function getItemsVisible(): number {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export default function Slideshow({ images, height = 600 }: SlideshowProps) {
  const [current, setCurrent] = useState(0);
  const [itemsVisible, setItemsVisible] = useState(1);

  useEffect(() => {
    const update = () => setItemsVisible(getItemsVisible());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    setCurrent((c) => Math.min(c, Math.max(0, images.length - itemsVisible)));
  }, [itemsVisible, images.length]);

  const maxIndex = Math.max(0, images.length - itemsVisible);
  const slideWidthPct = 100 / itemsVisible;

  const goTo = useCallback(
    (index: number) => setCurrent(Math.min(Math.max(index, 0), maxIndex)),
    [maxIndex]
  );

  return (
    <div className="relative overflow-hidden" style={{ height }}>
      {/* Track */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * slideWidthPct}%)` }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="relative shrink-0 h-full"
            style={{ width: `${slideWidthPct}%` }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              quality={90}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 inset-x-0 flex justify-center items-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Slide ${index + 1}`}
            className={`rounded-full cursor-pointer transition-all duration-200 w-2 h-2 ${
              index === current ? ' bg-beige' : ' bg-beige/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
