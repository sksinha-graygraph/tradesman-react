import DeferredBackground from "../components/DeferredBackground.jsx";
import Image from "../components/Image.jsx";
import { Link } from "react-router-dom";

import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";

import ProjectGallery from "../components/ProjectGallery.jsx";

export default function Projects() {
  return (
    <main>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/assets/optimized/projects-banner-DudI0Pjr.5cdf3563f1.webp" loading="eager" fetchPriority="high" sizes="100vw" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="absolute inset-0 overflow-hidden z-[1]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-20 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              {"Our Projects"}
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
                  {"Projects"}
                </span>
              </div>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background" />
      </section>
      <DeferredBackground as="section" id="projects" className="relative" style={{backgroundImage: "linear-gradient(rgba(30, 35, 48, 0.94), rgba(30, 35, 48, 0.96)), url(\"/assets/optimized/paint-bg-projects-DDmL-5gE.5f80898692.webp\")", backgroundSize: "cover", backgroundPosition: "center center", backgroundAttachment: "fixed"}}>
        <div className="container mx-auto px-6 md:px-12 lg:px-20 pt-16 lg:pt-24 pb-8">
          <div className="text-center">
            <span className="inline-flex items-center justify-center gap-2 text-primary mb-4">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium tracking-wider uppercase text-white/80">
                {"Our Complete Projects"}
              </span>
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white">
              {"See Our Work "}
              <span className="text-accent">
                {"in Action"}
              </span>
            </h2>
            <p className="text-white/70 max-w-3xl mx-auto mt-4">
              {"Explore our completed painting and drywall projects and discover the difference professional workmanship makes. We take pride in delivering smooth finishes, seamless repairs, and beautifully refreshed interiors."}
            </p>
          </div>
        </div>
        <ProjectGallery index={0} />
        <ProjectGallery index={1} />
        <ProjectGallery index={2} />
        <ProjectGallery index={3} />
        <ProjectGallery index={4} />
        <ProjectGallery index={5} />
        <ProjectGallery index={6} />
        <ProjectGallery index={7} />
      </DeferredBackground>
      <section className="py-12 md:py-20 lg:py-20 bg-gradient-to-br from-white via-muted/30 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary)/0.08)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(var(--primary)/0.06)_0%,_transparent_50%)]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <span className="section-badge mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Our Transformations"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4">
              {"Before & "}
              <span className="section-title-accent">
                {"After"}
              </span>
              {" – Real Project Transformations"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4 text-sm md:text-base lg:text-lg">
              {"Explore the transformation achieved through our expert drywall repair, interior painting, and finishing services. See how we restore damaged surfaces, update interiors, and deliver clean, professional results."}
            </p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>
    </main>
  );
}
