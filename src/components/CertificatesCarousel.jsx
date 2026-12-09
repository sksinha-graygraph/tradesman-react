import Image from "./Image.jsx";
import { useCallback, useEffect, useState } from "react";
import certificates from "../data/certificates.js";

// Awards & Certifications carousel. Shows 3 cards on desktop, 2 on tablet, 1 on mobile.
// Auto-advances every 5 seconds and wraps around at the end.
export default function CertificatesCarousel() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, certificates.length - visible);

  const next = useCallback(() => setCurrent((c) => Math.min(c + 1, maxIndex)), [maxIndex]);
  const prev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  // Keep the index valid when the number of visible cards changes.
  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [maxIndex]);

  return (
    <div className="mb-10 md:mb-16 relative">
      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={prev}
          disabled={current === 0}
          className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all ${
            current === 0
              ? "border-white/30 text-white/40 cursor-not-allowed"
              : "border-white/50 text-white hover:bg-white/20 hover:border-white"
          }`}
          aria-label="Previous certificates"
        >
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
        </button>

        <div className="flex-1 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * (100 / visible)}%)` }}
          >
            {certificates.map((c) => (
              <div key={c.id} className="flex-shrink-0 px-1.5 md:px-3" style={{ width: `${100 / visible}%` }}>
                <div className="bg-card rounded-lg md:rounded-xl p-3 md:p-4 shadow-soft hover:shadow-medium transition-shadow h-full">
                  <div className="aspect-[4/3] mb-3 md:mb-4 rounded-lg overflow-hidden bg-white flex items-center justify-center p-2 md:p-4">
                    <Image src={c.image} alt={c.title} loading="lazy" className="max-w-full max-h-full object-contain" />
                  </div>
                  <h4 className="font-semibold text-xs md:text-sm mb-1 line-clamp-2">{c.title}</h4>
                  <p className="text-muted-foreground text-xs line-clamp-2">{c.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={next}
          disabled={current >= maxIndex}
          className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all ${
            current >= maxIndex
              ? "border border-white/30 text-white/40 cursor-not-allowed"
              : "bg-white text-foreground hover:bg-white/90"
          }`}
          aria-label="Next certificates"
        >
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>

      <div className="flex justify-center gap-1.5 md:gap-2 mt-4 md:mt-6">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? "bg-white w-5 md:w-6" : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function ChevronLeft({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRight({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
