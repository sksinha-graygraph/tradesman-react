import { useState } from "react";
import reviews from "../data/reviews.js";

// Testimonials pager: two reviews per page, prev/next arrows, dot navigation.
// Reviews longer than 250 characters are clamped and get a Read More toggle.
export default function TestimonialsCarousel() {
  const [start, setStart] = useState(0);
  const total = reviews.length;

  const next = () => setStart((i) => (i + 1) % total);
  const prev = () => setStart((i) => (i - 1 + total) % total);

  // Two cards per page: the current review and the one after it.
  const pair = [0, 1].map((offset) => ({
    ...reviews[(start + offset) % total],
    displayIndex: offset,
  }));

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-4 md:gap-8">
        {pair.map((r) => (
          <ReviewCard key={`${r.id}-${start}`} testimonial={r} isHidden={r.displayIndex === 1} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 md:gap-4 mt-6 md:mt-8">
        <button
          onClick={prev}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
        </button>

        <div className="flex gap-1.5">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setStart(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === start ? "bg-primary" : "bg-muted-foreground/30"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
        </button>
      </div>

      <p className="text-center text-muted-foreground text-sm mt-4">
        {start + 1} of {total} reviews
      </p>
    </div>
  );
}

function ReviewCard({ testimonial, isHidden }) {
  const [expanded, setExpanded] = useState(false);
  const longText = testimonial.content.length > 250;

  return (
    <div className={`feature-card relative ${isHidden ? "hidden md:block" : ""}`}>
      <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-lg md:text-xl font-bold text-primary">{testimonial.name.charAt(0)}</span>
        </div>
        <div>
          <h4 className="font-semibold text-sm md:text-base">{testimonial.name}</h4>
          <p className="text-muted-foreground text-xs">{testimonial.location}</p>
          <div className="flex gap-0.5 mt-0.5">
            {Array.from({ length: testimonial.rating }).map((_, i) => (
              <Star key={i} className="w-3 h-3 md:w-4 md:h-4 text-accent fill-accent" />
            ))}
          </div>
        </div>
      </div>

      <p className={`text-muted-foreground leading-relaxed text-sm md:text-base ${expanded ? "" : "line-clamp-4"}`}>
        {'"'}{testimonial.content}{'"'}
      </p>

      {longText && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-primary hover:text-primary/80 text-sm font-medium mt-2 transition-colors"
        >
          {expanded ? "Collapse" : "Read More"}
        </button>
      )}

      <span className="absolute bottom-4 right-4 text-4xl md:text-6xl font-display text-accent/20">&quot;</span>
    </div>
  );
}

function Star({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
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
