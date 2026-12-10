import Image from "./Image.jsx";
import { useCallback, useEffect, useState } from "react";
import defaultFaqs from "../data/faq.js";
import slides from "../data/contactSlides.js";

// Two-column block: an accordion of FAQs on the left and an image slider on the right.
// The slider auto-advances every 5 seconds and has prev/next arrows plus dots.
export default function FaqSlider({ faqs = defaultFaqs }) {
  const [openIndex, setOpenIndex] = useState(-1);
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((i) => (i + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
      <div className="space-y-3 md:space-y-4">
        <div className="mb-6 md:mb-8">
          <span className="section-badge">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Frequently Asked
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display mt-4">
            <span className="gradient-text">Questions</span> <span className="section-title-accent">&amp; Answers</span>
          </h2>
        </div>

        {faqs.map((item, i) => (
          <div key={i} className="border border-border rounded-lg md:rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              className="w-full flex items-center justify-between p-4 md:p-6 text-left hover:bg-muted/50 transition-colors"
              aria-expanded={openIndex === i}
            >
              <span className="font-semibold pr-3 md:pr-4 text-sm md:text-base">{item.question}</span>
              <span className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#faa619] flex items-center justify-center flex-shrink-0 shadow-md">
                {openIndex === i ? <MinusIcon className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" /> : <PlusIcon className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" />}
              </span>
            </button>
            {openIndex === i && (
              <div className="px-4 pb-4 md:px-6 md:pb-6">
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div>
        <div className="relative aspect-[4/3]">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
            >
              <Image src={slide.image} alt={slide.title} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                <h3 className="text-lg md:text-2xl font-bold font-display mb-1 md:mb-2">{slide.title}</h3>
                <p className="text-white/80 text-xs md:text-sm">{slide.description}</p>
              </div>
            </div>
          ))}

          <div className="absolute top-3 right-3 md:top-4 md:right-4 flex gap-2">
            <button
              onClick={prev}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <button
              onClick={next}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-accent flex items-center justify-center hover:bg-accent/90 transition-colors text-white"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 md:bottom-4 flex gap-1.5 md:gap-2">
            {slides.map((_, i) => (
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

        <div className="bg-muted/50 rounded-lg md:rounded-xl p-4 md:p-6 text-center mt-6">
          <p className="text-muted-foreground mb-3 md:mb-4 text-sm md:text-base">
            Have more questions? We&apos;re here to help you make informed decisions.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 md:px-6 md:py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm md:text-base hover:bg-primary/90 transition-colors"
          >
            Contact Us Today
          </a>
        </div>
      </div>
    </div>
  );
}

function PlusIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function MinusIcon({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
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
