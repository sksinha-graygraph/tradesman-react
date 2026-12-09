import Image from "./Image.jsx";
import { useState } from "react";
import services from "../data/services.js";

// Service tabs with the card grid for the selected tab.
export default function ServicesTabs() {
  const [active, setActive] = useState(0);
  const tab = services[active];

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12">
        {services.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActive(i)}
            className={`px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
              i === active
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="text-center text-white/70 text-sm md:text-base mb-8 max-w-2xl mx-auto">
        {tab.description}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
        {tab.services.map((s) => (
          <div key={s.title} className="group relative overflow-hidden rounded-xl md:rounded-2xl cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden">
              <Image src={s.image} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 lg:p-6">
              <h3 className="text-sm md:text-lg lg:text-xl font-bold mb-1 md:mb-2 text-white leading-tight">
                {s.title}
              </h3>
              <p className="text-white/70 text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
                {s.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
