import Image from "./Image.jsx";
import { useCallback, useRef, useState } from "react";
import projects from "../data/beforeAfter.js";

// Draggable before/after comparison with a numbered project list.
// Drag (mouse or touch) across the image to move the divider; click a project to switch.
export default function BeforeAfterSlider() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);

  const updateFromClientX = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setPosition(pct);
  }, []);

  const project = projects[active];

  return (
    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
      <div className="relative">
        <div
          ref={containerRef}
          className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-strong aspect-[4/3] cursor-col-resize select-none"
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          onMouseMove={(e) => dragging && updateFromClientX(e.clientX)}
          onTouchStart={() => setDragging(true)}
          onTouchEnd={() => setDragging(false)}
          onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
        >
          <div className="absolute inset-0 bg-muted flex items-center justify-center">
            <Image src={project.afterImage} alt="After transformation" className="w-full h-full object-contain" draggable="false" />
          </div>
          <div className="absolute inset-0 overflow-hidden bg-muted" style={{ clipPath: `inset(0px ${100 - position}% 0px 0px)` }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <Image src={project.beforeImage} alt="Before transformation" className="w-full h-full object-contain" draggable="false" />
            </div>
          </div>

          <div
            className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
            style={{ left: `${position}%`, transform: "translateX(-50%)" }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-strong flex items-center justify-center cursor-grab active:cursor-grabbing">
              <div className="flex items-center gap-0.5">
                <ChevronLeft className="w-3 h-3 md:w-4 md:h-4 text-foreground" />
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-foreground" />
              </div>
            </div>
          </div>

          <div className="absolute top-3 left-3 md:top-4 md:left-4 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-foreground/80 text-background backdrop-blur-sm font-semibold text-xs md:text-sm pointer-events-none">
            Before
          </div>
          <div className="absolute top-3 right-3 md:top-4 md:right-4 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-primary/90 text-primary-foreground backdrop-blur-sm font-semibold text-xs md:text-sm pointer-events-none">
            After
          </div>
        </div>
        <p className="text-center mt-3 md:mt-4 text-muted-foreground text-xs md:text-sm">
          Drag the slider to compare before and after images and experience the difference quality workmanship makes.
        </p>
      </div>

      <div className="space-y-3 md:space-y-4">
        {projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => {
              setActive(i);
              setPosition(50);
            }}
            className={`w-full text-left p-4 md:p-6 rounded-xl md:rounded-2xl transition-all duration-300 ${
              active === i ? "bg-card shadow-medium border-2 border-primary/30" : "bg-card/50 hover:bg-card hover:shadow-soft"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs md:text-sm font-medium text-primary uppercase tracking-wider">{p.category}</span>
                <h3 className="text-base md:text-xl font-bold font-display mt-1">{p.title}</h3>
              </div>
              <div
                className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
                  active === i ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
              >
                <span className="font-bold text-sm md:text-base">{i + 1}</span>
              </div>
            </div>
          </button>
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
