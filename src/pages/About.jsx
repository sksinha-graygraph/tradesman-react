import DeferredBackground from "../components/DeferredBackground.jsx";
import VideoPreview from "../components/VideoPreview.jsx";
import Image from "../components/Image.jsx";
import { Link } from "react-router-dom";

import CertificatesCarousel from "../components/CertificatesCarousel.jsx";

import TestimonialsCarousel from "../components/TestimonialsCarousel.jsx";

export default function About() {
  return (
    <main>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/assets/optimized/about-banner-rZeUWmLP.562885279f.webp" loading="eager" fetchPriority="high" sizes="100vw" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="absolute inset-0 overflow-hidden z-[1]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-20 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              {"About Us"}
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
                  {"About Us"}
                </span>
              </div>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background" />
      </section>
      <section id="about" className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-stretch">
            <div className="flex flex-col justify-center">
              <span className="section-badge">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {"About Us"}
              </span>
              <h2 className="section-title text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display mt-4 mb-4">
                <span className="gradient-text">
                  {"Tradesman"}
                </span>
                {" "}
                <span className="section-title-accent">
                  {"Painting & Drywall Expert"}
                </span>
                <span className="block text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium mt-1">
                  {"Novato, CA"}
                </span>
              </h2>
              <div className="text-muted-foreground text-base md:text-lg leading-relaxed space-y-4 mb-6 md:mb-8">
                <p>
                  {"Founded in 1998, Tradesman Painting & Drywall has built a strong reputation for delivering high-quality interior painting and drywall services. We specialize in interior repaints, remodels, and room makeovers, helping homeowners and businesses transform their spaces with clean, professional results."}
                </p>
                <p>
                  {"Our team is known for expert drywall repair, drywall installation, and precise texture matching, ensuring seamless finishes that blend perfectly with existing surfaces. Whether it's repairing damaged walls, updating a single room, or completing a full interior remodel, we bring skill, attention to detail, and craftsmanship to every project."}
                </p>
                <p>
                  {"At Tradesman Painting & Drywall, we pride ourselves on reliability, clear communication, and quality workmanship. As a proud member of the Painting and Decorating Contractors of America (PDCA), we follow industry best practices and uphold the highest professional standards."}
                </p>
              </div>
              <div className="flex items-center gap-6 md:gap-8">
                <Image src="/assets/optimized/pdca-logo-CU8hLrdp.ad8131da90.webp" alt="PDCA - Painting Contractors Association" className="h-12 md:h-16 w-auto object-contain" />
                <Image src="/assets/optimized/expertise-badge-C1LZECpy.0ec49b5ecf.webp" alt="Expertise.com - Best Painters in Marin County 2022" className="h-16 md:h-20 w-auto object-contain" />
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <div className="h-full min-h-[280px] sm:min-h-[350px] lg:min-h-[500px]">
                <VideoPreview videoId="NCbjJ6J2e9Y" title="Tradesman Painting & Drywall - Company Video" className="w-full h-full absolute inset-0" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <DeferredBackground as="section" id="founder" className="py-12 md:py-20 lg:py-20 relative" style={{backgroundImage: "url(\"/assets/optimized/slider-gradient-bg-CAIp_5NV.a2983b891b.webp\")", backgroundSize: "cover", backgroundPosition: "center center"}}>
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-badge text-xs md:text-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Meet Our Founder"}
            </span>
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display mt-4">
              {"The Man Behind "}
              <span className="section-title-accent">
                {"Tradesman"}
              </span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-stretch">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]">
              <Image src="/assets/optimized/founder-perry-B9llnZcV.590c2eee58.webp" alt="Perry Laycock - Founder of Tradesman Painting & Drywall working on a ceiling" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-white">
                  {"Perry Laycock"}
                </h3>
                <span className="inline-block bg-primary text-primary-foreground px-3 py-1 md:px-4 md:py-1.5 rounded-full text-xs md:text-sm font-semibold mt-2">
                  {"Owner & Founder"}
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="space-y-4 md:space-y-5 text-muted-foreground text-sm md:text-base leading-relaxed">
                <p>
                  {"I founded Tradesman Painting & Drywall in 1998. I was born in San Francisco, a 3rd generation Californian, and raised in Marin County."}
                </p>
                <p>
                  {"My career in the painting industry started when I was 19 years old. I worked for the Point Reyes National Seashore park services by painting historical landmarks such as the \"old red barn\" which survived the great Quake of 1906 and the \"lighthouse\", built in 1870, located on the Point Reyes coastline."}
                </p>
                <p>
                  {"My painting career transitioned into High-rise painting in downtown San Francisco for Alpha Painting and Waterproofing and Rainbow Painting & Decorating at which time I joined the Painters and Tapers Union."}
                </p>
                <p>
                  {"After several years of High-rise work, I was blessed to be offered employment with \"Bob Kunst Painting, Inc.\" in San Rafael, California. I was a job foreman for 10.5 years. While working for Bob I graduated from the"}
                  <span style={{fontFamily: "Georgia, \"Times New Roman\", serif", fontStyle: "italic", fontWeight: "500"}}>
                    {"Painting, Decorating, and Contractors' of America Apprenticeship School"}
                  </span>
                  {". While attending the program I was privileged to be a student of the gifted Wolfgang Heinritz the 3rd, who was a master painter of faux marble and various decorative finishes."}
                </p>
                <p>
                  {"It is the combination of my experiences and training's over 38 years that allows me to bring to my clients the necessary skills it takes to be the best in my field."}
                </p>
                <blockquote className="border-l-4 border-primary pl-4 md:pl-6 py-2 my-4 md:my-6">
                  <p className="text-lg md:text-xl lg:text-2xl text-foreground" style={{fontFamily: "Georgia, \"Times New Roman\", serif", fontStyle: "italic", fontWeight: "500"}}>
                    {"\"Every job is a portrait of the person who did it\""}
                  </p>
                </blockquote>
                <p className="text-base md:text-lg font-semibold text-foreground">
                  {"At Tradesman we autograph our work with care!"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DeferredBackground>
      <section className="py-12 md:py-20 lg:py-20 relative bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-badge text-xs md:text-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"What Drives Us"}
            </span>
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display mt-4">
              {"Vision, Mission & "}
              <span className="section-title-accent">
                {"Values"}
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 ease-out text-center group">
              <div className="flex justify-center mb-4">
                <span className="w-3 h-3 rounded-full bg-primary" />
              </div>
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles w-10 h-10 md:w-12 md:h-12 text-white group-hover:text-white/90 transition-colors duration-300">
                    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                    <path d="M20 3v4" />
                    <path d="M22 5h-4" />
                    <path d="M4 17v2" />
                    <path d="M5 18H3" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4">
                {"Our Vision"}
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {"To be the most trusted name in painting and drywall services, setting the standard for quality, professionalism, and customer satisfaction in every project we undertake."}
              </p>
            </div>
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 ease-out text-center group">
              <div className="flex justify-center mb-4">
                <span className="w-3 h-3 rounded-full bg-primary" />
              </div>
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket w-10 h-10 md:w-12 md:h-12 text-white group-hover:text-white/90 transition-colors duration-300">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4">
                {"Our Mission"}
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {"To deliver exceptional painting and drywall services that transform spaces and exceed expectations, built on a foundation of craftsmanship, integrity, and lasting relationships with our clients."}
              </p>
            </div>
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 ease-out text-center group">
              <div className="flex justify-center mb-4">
                <span className="w-3 h-3 rounded-full bg-primary" />
              </div>
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-diamond w-10 h-10 md:w-12 md:h-12 text-white group-hover:text-white/90 transition-colors duration-300">
                    <path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-display text-foreground mb-4">
                {"Our Values"}
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {"Quality craftsmanship, honest communication, respect for your home, attention to detail, and a commitment to customer satisfaction guide everything we do at Tradesman Painting & Drywall."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[600px]">
            <Image src="/assets/optimized/paint-pouring-BYDbWU_z.34a5fb7afe.webp" alt="Professional painter pouring paint" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-foreground/50 lg:hidden" />
          </div>
          <div className="bg-foreground py-12 px-6 md:py-16 md:px-12 lg:py-20 lg:px-16 xl:px-20">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <span className="w-8 h-[2px] bg-primary" />
              <span className="text-primary text-sm font-medium tracking-wider uppercase">
                {"Know About Us"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display text-white leading-tight mb-4 md:mb-6">
              {"Why Choose Tradesman"}
            </h2>
            <p className="text-white/70 text-sm md:text-base leading-relaxed mb-8 md:mb-12">
              {"With over 38 years of experience, we deliver exceptional painting and drywall services that transform your spaces. Our commitment to quality craftsmanship, attention to detail, and customer satisfaction has made us the trusted choice for homeowners and businesses."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "0ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy w-7 h-7 md:w-8 md:h-8 text-white">
                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                    <path d="M4 22h16" />
                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"PDCA Certified Member"}
                </span>
              </div>
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "100ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-7 h-7 md:w-8 md:h-8 text-white">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"Flexible Schedule Options"}
                </span>
              </div>
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "200ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf w-7 h-7 md:w-8 md:h-8 text-white">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"Eco Friendly & Clean Work Area"}
                </span>
              </div>
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "300ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 w-7 h-7 md:w-8 md:h-8 text-white">
                    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                    <path d="M10 6h4" />
                    <path d="M10 10h4" />
                    <path d="M10 14h4" />
                    <path d="M10 18h4" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"Established in 1998"}
                </span>
              </div>
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "400ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-7 h-7 md:w-8 md:h-8 text-white">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"Locally Owned & Operated"}
                </span>
              </div>
              <div className="group bg-[hsl(220_25%_22%)] hover:bg-[hsl(220_25%_25%)] rounded-xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col items-center text-center" style={{animationDelay: "500ms"}}>
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#faa619] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-xl transition-all duration-300 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-7 h-7 md:w-8 md:h-8 text-white">
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm md:text-base leading-tight">
                  {"Licensed & Insured"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center mb-10 md:mb-16">
            <span className="section-badge">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Our Process"}
            </span>
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display mt-4">
              {"How We "}
              <span className="section-title-accent">
                {"Work"}
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mt-4 text-sm md:text-base lg:text-lg">
              {"From initial consultation to final walkthrough, we follow a proven process to deliver exceptional results on every project."}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="relative group">
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />
              <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 text-center z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {"Step 01"}
                </div>
                <div className="flex justify-center mt-4 mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-text w-8 h-8 md:w-10 md:h-10 text-white">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      <path d="M13 8H7" />
                      <path d="M17 12H7" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-foreground mb-3">
                  {"Free Consultation"}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {"We start with a detailed walkthrough of your space, discussing your vision, preferences, and budget to create a tailored plan."}
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />
              <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 text-center z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {"Step 02"}
                </div>
                <div className="flex justify-center mt-4 mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brush w-8 h-8 md:w-10 md:h-10 text-white">
                      <path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
                      <path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-foreground mb-3">
                  {"Color & Material Selection"}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {"Our experts help you choose the perfect colors and finishes, providing samples and recommendations that match your style."}
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent z-0" />
              <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 text-center z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {"Step 03"}
                </div>
                <div className="flex justify-center mt-4 mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paint-bucket w-8 h-8 md:w-10 md:h-10 text-white">
                      <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" />
                      <path d="m5 2 5 5" />
                      <path d="M2 13h15" />
                      <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-foreground mb-3">
                  {"Professional Execution"}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {"Our skilled team prepares surfaces meticulously and applies premium paints with precision, ensuring a flawless finish."}
                </p>
              </div>
            </div>
            <div className="relative group">
              <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 text-center z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {"Step 04"}
                </div>
                <div className="flex justify-center mt-4 mb-6">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#faa619] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check w-8 h-8 md:w-10 md:h-10 text-white">
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold font-display text-foreground mb-3">
                  {"Final Walkthrough"}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {"We conduct a thorough inspection with you, addressing any touch-ups to ensure complete satisfaction before project completion."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-20 relative overflow-hidden" style={{backgroundColor: "rgb(242, 140, 90)"}}>
        <div className="absolute inset-0 opacity-20" style={{background: "repeating-conic-gradient(transparent 0deg, rgb(238, 108, 43) 1deg, transparent 2deg, transparent 10deg)"}} />
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent" />
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium tracking-wider uppercase bg-white/20 text-white">
              <span className="w-2 h-2 rounded-full bg-white" />
              {"Recognition"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4 text-white">
              {"Awards & "}
              <span className="text-foreground">
                {"Certifications"}
              </span>
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mt-4 text-sm md:text-base lg:text-lg">
              {"Our commitment to excellence has earned us recognition from industry leaders and the trust of thousands of satisfied customers."}
            </p>
          </div>
          <CertificatesCarousel />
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
      <section className="py-12 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center mb-8 md:mb-12">
            <span className="section-badge text-xs md:text-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Perry In Action"}
            </span>
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl font-display mt-4">
              {"Craftsmanship "}
              <span className="section-title-accent">
                {"At Work"}
              </span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              {"A glimpse into the dedication and skill Perry brings to every project"}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <div className="flex -ml-4" style={{transform: "translate3d(0px, 0px, 0px)"}}>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4" style={{transform: "translate3d(0px, 0px, 0px)"}}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/perry-1-CiTJpLzJ.8ff49dfa47.webp" alt="Perry spraying texture on scaffolding" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4" style={{transform: "translate3d(0px, 0px, 0px)"}}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/perry-2-C1y_TkMC.61d5155e09.webp" alt="Perry sanding drywall on a ladder" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center top"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4" style={{transform: "translate3d(0px, 0px, 0px)"}}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/3-DqAH-QQg.6c95b32beb.webp" alt="Perry standing by his PDCA work van" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4" style={{transform: "translate3d(0px, 0px, 0px)"}}>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/perry-4-BnWC8gK0.af4287412b.webp" alt="Perry using a paint sprayer" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/perry-5-CHCpqo59.71dfc81bef.webp" alt="Perry at the paint store color studio" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/perry-6-CHBd_gz7.ad5bbb1103.webp" alt="Perry applying drywall mud with a trowel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              <div className="min-w-0 shrink-0 grow-0 basis-1/2 md:basis-1/3 lg:basis-1/4 pl-4">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-medium group">
                  <Image src="/assets/optimized/1-CbwXP3Mr.a89f2df160.webp" alt="Perry Laycock business card - Fine Interior Finishes" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style={{objectPosition: "center center"}} />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
