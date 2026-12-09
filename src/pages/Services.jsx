import DeferredBackground from "../components/DeferredBackground.jsx";
import Image from "../components/Image.jsx";
import { useState } from "react";
import { Link } from "react-router-dom";

import LuxurySlider from "../components/LuxurySlider.jsx";

import TestimonialsCarousel from "../components/TestimonialsCarousel.jsx";
import serviceCategories from "../data/services.js";

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState(serviceCategories[0].id);
  const activeCategory = serviceCategories.find((category) => category.id === activeServiceId) ?? serviceCategories[0];

  return (
    <main>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/assets/optimized/services-banner-BhXjwjyW.ef905abb73.webp" loading="eager" fetchPriority="high" sizes="100vw" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="absolute inset-0 overflow-hidden z-[1]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-20 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              {"Our Services"}
            </h1>
            <nav aria-label="Breadcrumb" className="flex justify-center items-center gap-2 mt-4">
              <Link to="/" className="flex items-center gap-1 text-white/80 hover:text-white transition-colors text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-4 h-4">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                </svg>
                <span>
                  {"Home"}
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-4 h-4 text-white/60">
                  <path d="m9 18 6-6-6-6" />
                </svg>
                <span className="text-white font-medium text-sm">
                  {"Services"}
                </span>
              </div>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background" />
      </section>
      <section className="py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-muted/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-70" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/50 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="text-center mb-10 md:mb-14">
            <span className="section-badge mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Trusted Professionals"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4 text-foreground">
              {"Why Clients "}
              <span className="section-title-accent">
                {"Trust Us"}
              </span>
            </h2>
            <p className="text-foreground mt-4 max-w-2xl mx-auto text-sm md:text-base">
              {"Decades of expertise, thousands of satisfied homeowners, and a commitment to quality that speaks for itself."}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 text-center border border-border/50 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award w-6 h-6 md:w-7 md:h-7 text-primary">
                  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                  <circle cx="12" cy="8" r="6" />
                </svg>
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-primary mb-1">
                {"38+"}
              </div>
              <div className="text-sm md:text-base font-semibold text-foreground mb-1">
                {"Years Experience"}
              </div>
              <p className="text-xs md:text-sm text-foreground/70 hidden sm:block">
                {"Serving Marin County since 1998"}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 text-center border border-border/50 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-6 h-6 md:w-7 md:h-7 text-primary">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-primary mb-1">
                {"2,500+"}
              </div>
              <div className="text-sm md:text-base font-semibold text-foreground mb-1">
                {"Projects Completed"}
              </div>
              <p className="text-xs md:text-sm text-foreground/70 hidden sm:block">
                {"Homes transformed with care"}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 text-center border border-border/50 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big w-6 h-6 md:w-7 md:h-7 text-primary">
                  <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-primary mb-1">
                {"100%"}
              </div>
              <div className="text-sm md:text-base font-semibold text-foreground mb-1">
                {"Licensed & Insured"}
              </div>
              <p className="text-xs md:text-sm text-foreground/70 hidden sm:block">
                {"Full coverage for your peace of mind"}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl md:rounded-2xl p-5 md:p-6 lg:p-8 text-center border border-border/50 shadow-soft hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star w-6 h-6 md:w-7 md:h-7 text-primary">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-primary mb-1">
                {"5-Star"}
              </div>
              <div className="text-sm md:text-base font-semibold text-foreground mb-1">
                {"Customer Rating"}
              </div>
              <p className="text-xs md:text-sm text-foreground/70 hidden sm:block">
                {"Consistently top-rated service"}
              </p>
            </div>
          </div>
        </div>
      </section>
      <DeferredBackground as="section" id="services" className="py-12 md:py-16 lg:py-20 relative" style={{backgroundImage: "linear-gradient(rgba(30, 35, 48, 0.92), rgba(30, 35, 48, 0.95)), url(\"/assets/optimized/paint-bg-services-Dfnuqpeg.3082537af6.webp\")", backgroundSize: "cover", backgroundPosition: "center center", backgroundAttachment: "fixed"}}>
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="text-center mb-8 md:mb-12">
            <span className="inline-flex items-center justify-center gap-2 text-primary mb-4">
              <span className="text-sm font-medium tracking-wider uppercase">
                {"Our Best Services"}
              </span>
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-white">
              {"Our Professional Services"}
            </h2>
            <p className="text-lg md:text-xl text-accent font-medium mt-2">
              {"Services We Offer"}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12" role="tablist" aria-label="Service categories">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                id={`service-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={activeCategory.id === category.id}
                aria-controls="service-category-panel"
                onClick={() => setActiveServiceId(category.id)}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${activeCategory.id === category.id ? "bg-primary text-primary-foreground shadow-lg" : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"}`}
              >
                {category.label}
              </button>
            ))}
          </div>
          <p className="text-center text-white/70 text-sm md:text-base mb-8 max-w-2xl mx-auto">
            {activeCategory.description}
          </p>
          <div id="service-category-panel" role="tabpanel" aria-labelledby={`service-tab-${activeCategory.id}`} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
            {activeCategory.services.map((service) => (
              <article key={service.title} className="group relative overflow-hidden rounded-xl md:rounded-2xl">
                <div className="aspect-[3/4] overflow-hidden">
                  <Image src={service.image} alt={service.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 lg:p-6">
                  <h3 className="text-sm md:text-lg lg:text-xl font-bold mb-1 md:mb-2 text-white leading-tight">{service.title}</h3>
                  <p className="text-white/80 text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </DeferredBackground>
      <section className="py-16 md:py-24 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-[4.2fr_5.8fr] gap-12 lg:gap-16 items-center">
            <div className="flex flex-col">
              <div className="flex">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest text-[#C8A96B] bg-[#C8A96B]/10 mb-5 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] animate-pulse" />
                  {"Interior Design Project"}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5.5xl font-bold font-display text-slate-900 leading-tight mb-4 tracking-tight">
                {"Luxury Interior Transformation by Expert Tradesmen Painting"}
              </h2>
              <div className="flex items-center gap-2 text-slate-500 font-medium mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-5 h-5 text-[#C8A96B] shrink-0">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  {"10 Deer Island Lane, Novato, CA 94945"}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
                {"Our Tradesmen Painting team transformed this exceptional waterfront residence with premium interior finishes, designer color palettes, and meticulous craftsmanship. Every room was carefully prepared and painted to enhance the home's luxury appeal while complementing its stunning architectural features."}
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
                <li className="flex items-center gap-3 text-slate-750 text-sm sm:text-base font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#C8A96B]/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3 h-3 stroke-[3]">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    {"Premium Interior Painting"}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-750 text-sm sm:text-base font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#C8A96B]/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3 h-3 stroke-[3]">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    {"Designer Color Consultation"}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-750 text-sm sm:text-base font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#C8A96B]/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3 h-3 stroke-[3]">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    {"Luxury Finish Work"}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-750 text-sm sm:text-base font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#C8A96B]/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3 h-3 stroke-[3]">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    {"Detailed Surface Preparation"}
                  </span>
                </li>
                <li className="flex items-center gap-3 text-slate-750 text-sm sm:text-base font-medium">
                  <span className="w-5 h-5 rounded-full bg-[#C8A96B]/15 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3 h-3 stroke-[3]">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span className="leading-tight">
                    {"High-End Residential Project"}
                  </span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-3">
                <Link to="/interior-painting" className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white font-semibold bg-primary hover:bg-accent transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  {"Interior Painting Details"}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">{"→"}</span>
                </Link>
                <Link to="/projects" className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white font-semibold bg-[#C8A96B] hover:bg-[#b5955a] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  {"View More Projects"}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    {"→"}
                  </span>
                </Link>
              </div>
            </div>
            <LuxurySlider />
          </div>
        </div>
      </section>
      <section className="py-8 relative z-10">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 -mt-8 md:-mt-20">
            <div className="feature-card flex items-center gap-3 md:gap-4 bg-card p-4 md:p-5 mx-0 my-[5px]" style={{animationDelay: "0ms"}}>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paintbrush w-5 h-5 md:w-6 md:h-6 text-accent">
                  <path d="m14.622 17.897-10.68-2.913" />
                  <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
                  <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">
                  {"Smart Work"}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  {"Efficient techniques for flawless results"}
                </p>
              </div>
            </div>
            <div className="feature-card flex items-center gap-3 md:gap-4 bg-card p-4 md:p-5 mx-0 my-[5px]" style={{animationDelay: "100ms"}}>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-5 h-5 md:w-6 md:h-6 text-accent">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">
                  {"Unique Quality"}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  {"Premium materials, lasting finish"}
                </p>
              </div>
            </div>
            <div className="feature-card flex items-center gap-3 md:gap-4 bg-card p-4 md:p-5 mx-0 my-[5px]" style={{animationDelay: "200ms"}}>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 md:w-6 md:h-6 text-accent">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">
                  {"Skilled Team"}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  {"Experienced professionals you can trust"}
                </p>
              </div>
            </div>
            <div className="feature-card flex items-center gap-3 md:gap-4 bg-card p-4 md:p-5 mx-0 my-[5px]" style={{animationDelay: "300ms"}}>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dollar-sign w-5 h-5 md:w-6 md:h-6 text-accent">
                  <line x1="12" x2="12" y1="2" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-sm md:text-base">
                  {"Best Pricing"}
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  {"Competitive rates, no hidden fees"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-20 relative overflow-hidden">
        <DeferredBackground as="div" className="absolute inset-0 z-0 bg-fixed bg-center bg-cover" style={{backgroundImage: "url(\"/assets/optimized/paint-bg-projects-DDmL-5gE.5f80898692.webp\")", backgroundAttachment: "fixed"}}>
          <div className="absolute inset-0 bg-foreground/85" />
        </DeferredBackground>
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium tracking-wider uppercase bg-primary/20 text-primary-foreground">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary" />
              {"Start Your Project Today"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4 md:mt-6 mb-4 md:mb-6 text-white">
              {"Let's "}
              <span className="text-accent">
                {"Transform"}
              </span>
              {" Your Home or Business"}
            </h2>
            <p className="text-white/80 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-3 md:mb-6">
              {"Get a free estimate for expert interior painting, drywall repair, or installation services in Novato, CA. We deliver clean, reliable, and high-quality results you can trust."}
            </p>
            <p className="text-white/80 text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-6 md:mb-10">
              {"Call now or request your quote online to get started."}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
              <Link to="/contact" className="btn-primary gap-2 w-full sm:w-auto justify-center">
                {"Get Free Quote"}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 md:w-5 md:h-5">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <a href="tel:+14155044968" className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 border-2 border-white text-white hover:bg-white hover:text-foreground gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 md:w-5 md:h-5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {"(415) 504-4968"}
              </a>
            </div>
            <div className="mt-8 md:mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-white/70 text-xs md:text-sm">
              <div className="flex items-center gap-1.5 md:gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  {"Free Estimates"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 md:gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  {"Licensed & Insured"}
                </span>
              </div>
              <div className="flex items-center gap-1.5 md:gap-2">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>
                  {"Satisfaction Guaranteed"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="testimonials" className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="section-badge mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Our Testimonials"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4">
              {"What They "}
              <span className="section-title-accent">
                {"Say About Us"}
              </span>
            </h2>
            <p className="text-muted-foreground mt-4 text-sm md:text-base max-w-2xl mx-auto">
              {"Real reviews from our valued customers across the Bay Area"}
            </p>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>
    </main>
  );
}
