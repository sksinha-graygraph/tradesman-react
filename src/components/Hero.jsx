import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Image from "./Image.jsx";
import slides from "../data/heroSlides.js";

// Hero carousel: four slides, auto-advances every 6 seconds.

function layerCls(i, current) {
  return i === current ? "opacity-100 z-10" : "opacity-0 z-0";
}

function dotCls(i, current) {
  return i === current
    ? "w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 bg-primary w-6 md:w-8"
    : "w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 bg-white/40 hover:bg-white/60";
}

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [visited, setVisited] = useState([0]);
  const locked = useRef(false);

  useEffect(() => {
    setVisited((previous) => previous.includes(current) ? previous : [...previous, current]);
  }, [current]);

  const go = (i) => {
    if (locked.current) return;
    locked.current = true;
    setTimeout(() => { locked.current = false; }, 800);
    setCurrent((i + slides.length) % slides.length);
  };

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-[65vh] md:min-h-[80vh] overflow-hidden">
      {slides.map((slide, i) => (
        <div key={slide.image} aria-hidden="true" className={"absolute inset-0 transition-opacity duration-1000 ease-in-out " + layerCls(i, current)}>
          {visited.includes(i) && <Image src={slide.image} alt="" loading="eager" fetchPriority={i === 0 ? "high" : "auto"} sizes="(min-width: 768px) max(100vw, 143vh), max(100vw, 116vh)"
            className="absolute inset-0 w-full h-full object-cover object-center" style={{ transform: i === 0 ? "scale(1)" : "scale(1.05)" }} />}
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
      ))}
      <button onClick={() => go(current - 1)} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300 group" aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button onClick={() => go(current + 1)} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300 group" aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <div className="container mx-auto px-4 md:px-6 lg:px-10 relative z-20 h-full">
        <div className="flex flex-col items-center justify-center min-h-[65vh] md:min-h-[80vh] py-10 md:py-12 text-center">
          <div className="mb-4 md:mb-5 transition-all duration-700 opacity-100 translate-y-0">
            <span className="inline-flex items-center gap-2 text-primary text-sm md:text-base font-medium tracking-wider">
              <span className="w-1 h-3 md:h-4 bg-primary" />
              {"38 Years Of Experience"}
              <span className="w-1 h-3 md:h-4 bg-primary" />
            </span>
          </div>
          <div className="overflow-hidden">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight font-display text-white mb-1 transition-all duration-700 delay-100 opacity-100 translate-y-0">
              {slides[current].title}
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight font-display text-white mb-5 md:mb-6 transition-all duration-700 delay-200 opacity-100 translate-y-0">
              {slides[current].subtitle}
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 transition-all duration-700 delay-300 opacity-100 translate-y-0">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:scale-105 hover:shadow-lg h-10 bg-secondary hover:bg-primary hover:text-primary-foreground text-secondary-foreground px-5 py-4 md:px-6 md:py-5 text-sm md:text-base group font-semibold rounded-md transition-all duration-300">
              {"Get Started"}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
            <Link to="/services" className="inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:scale-105 hover:shadow-lg h-10 bg-primary hover:bg-secondary hover:text-secondary-foreground text-primary-foreground px-5 py-4 md:px-6 md:py-5 text-sm md:text-base font-semibold rounded-md transition-all duration-300">
              {"Our Services"}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-2 w-4 h-4">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="flex gap-2 mt-6 md:mt-8">
            <button className={dotCls(0, current)} aria-label="Go to slide 1" onClick={() => go(0)} />
            <button className={dotCls(1, current)} aria-label="Go to slide 2" onClick={() => go(1)} />
            <button className={dotCls(2, current)} aria-label="Go to slide 3" onClick={() => go(2)} />
            <button className={dotCls(3, current)} aria-label="Go to slide 4" onClick={() => go(3)} />
          </div>
        </div>
      </div>
    </section>
  );
}
