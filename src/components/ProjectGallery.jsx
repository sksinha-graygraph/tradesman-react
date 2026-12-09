import Image from "./Image.jsx";
import { useCallback, useEffect, useState } from "react";
import sections from "../data/projectSections.js";
import useVisible from "./useVisible.js";

// One project-gallery band. Each card cycles through its photos every 3 seconds.
// The row auto-advances every 5 seconds and shows 1 to 4 cards depending on width.
export default function ProjectGallery({ index }) {
  const section = sections[index];
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(4);
  const [ref, inView] = useVisible();

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 768) setVisible(2);
      else if (window.innerWidth < 1024) setVisible(3);
      else setVisible(4);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, section.projects.length - visible);

  const next = useCallback(() => setCurrent((c) => (c >= maxIndex ? 0 : c + 1)), [maxIndex]);
  const prev = useCallback(() => setCurrent((c) => (c <= 0 ? maxIndex : c - 1)), [maxIndex]);

  useEffect(() => {
    setCurrent((c) => Math.min(c, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (!inView) return undefined;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, inView]);

  return (
    <div ref={ref} className={`py-16 lg:py-20 ${index % 2 === 1 ? "bg-white/5" : ""}`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-primary mb-3">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium tracking-wider uppercase text-white/80">Project Gallery</span>
            </span>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-white">
              {section.sectionTitle.replace(section.sectionAccent, "")}
              <span className="text-accent">{section.sectionAccent}</span>
            </h3>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors text-white"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full bg-accent flex items-center justify-center hover:bg-accent/90 transition-colors text-white"
              aria-label="Next project"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * (100 / visible)}%)` }}
          >
            {section.projects.map((project) => (
              <div key={project.id} className="flex-shrink-0 px-3" style={{ width: `${100 / visible}%` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {maxIndex > 0 && (
          <div className="flex justify-center gap-2 mt-6">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-accent w-6" : "bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const [frame, setFrame] = useState(0);
  const [ref, visible] = useVisible();
  const [visited, setVisited] = useState([]);

  useEffect(() => {
    if (visible) setVisited((previous) => previous.includes(frame) ? previous : [...previous, frame]);
  }, [frame, visible]);

  useEffect(() => {
    if (!visible) return undefined;
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % project.images.length);
    }, 3000);
    return () => clearInterval(id);
  }, [project.images.length, visible]);

  return (
    <div ref={ref} className="group relative overflow-hidden rounded-2xl cursor-pointer">
      <div className="aspect-[4/5] overflow-hidden relative">
        {project.images.map((src, i) => visited.includes(i) && (
          <Image
            key={i}
            src={src}
            alt={`${project.title} ${i + 1}`}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === frame ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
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
