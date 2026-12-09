import DeferredBackground from "../components/DeferredBackground.jsx";
import Image from "../components/Image.jsx";
import { Link } from "react-router-dom";

import TestimonialsCarousel from "../components/TestimonialsCarousel.jsx";

export default function Testimonials() {
  return (
    <main>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/assets/optimized/testimonials-banner-C2_2haSt.68f6a3d267.webp" loading="eager" fetchPriority="high" sizes="100vw" alt="" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="absolute inset-0 overflow-hidden z-[1]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-20 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              {"Testimonials"}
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
                  {"Testimonials"}
                </span>
              </div>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background" />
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
    </main>
  );
}
