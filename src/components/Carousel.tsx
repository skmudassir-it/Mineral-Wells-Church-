"use client";
import { useRef, useState, useEffect, useCallback, ReactNode } from "react";

interface CarouselProps {
  children: ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}

export default function Carousel({
  children,
  autoPlay = true,
  interval = 4000,
  className = "",
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = children.length;

  const scrollTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
    setCurrent(index);
  }, []);

  const next = useCallback(() => scrollTo((current + 1) % count), [current, count, scrollTo]);
  const prev = useCallback(() => scrollTo((current - 1 + count) % count), [current, count, scrollTo]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [autoPlay, paused, next, interval]);

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Track */}
      <div
        ref={trackRef}
        className="carousel-track flex overflow-x-auto gap-6 scroll-smooth pb-2"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {children.map((child, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[280px] sm:w-[320px]"
            style={{ scrollSnapAlign: "start" }}
          >
            {child}
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-colors z-10"
      >
        ‹
      </button>
      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md border border-slate-200 text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-colors z-10"
      >
        ›
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? "bg-[#1E3A8A] w-6" : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
