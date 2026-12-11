import DeferredBackground from "../components/DeferredBackground.jsx";
import VideoPreview from "../components/VideoPreview.jsx";
import Image from "../components/Image.jsx";
import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import ServicesTabs from "../components/ServicesTabs.jsx";
import LuxurySlider from "../components/LuxurySlider.jsx";

import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";

import CertificatesCarousel from "../components/CertificatesCarousel.jsx";

import TestimonialsCarousel from "../components/TestimonialsCarousel.jsx";

import FaqSlider from "../components/FaqSlider.jsx";
import faqs from "../data/homepageFaq.js";
import "../styles/home.css";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="pt-20">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <Hero />
      <div className="home-intro">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <h1 className="home-intro-title font-display">
            <span className="home-intro-location">Trusted Marin County</span>{" "}
            <span className="home-intro-services">Painting Contractors &amp; Drywall Experts</span>
          </h1>
          <span className="home-intro-rule" aria-hidden="true" />
        </div>
      </div>
      <section className="py-16 md:py-24 bg-muted/30" style={{ paddingTop: "1rem" }}>
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <span className="section-badge mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"What We Offer"}
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-display text-foreground mt-4 mb-4">
              {"Our Core "}
              <span className="section-title-accent">
                {"Services"}
              </span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              {"Professional painting and drywall services with over 38 years of experience. Quality craftsmanship guaranteed on every project."}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-10">
            <div className="group relative" style={{animationDelay: "0ms"}}>
              <div className="bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 shadow-soft hover:shadow-medium transition-all duration-400 h-full">
                <div className="relative h-48 md:h-52 overflow-hidden">
                  <Image src="/assets/optimized/interior-result-D7Q-zQDz.a0d0139ed7.webp" alt="Residential Painting" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg font-display shadow-md">
                    {"01"}
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-[#faa619] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house w-5 h-5 text-white">
                        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                        <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold font-display text-foreground">
                      {"Residential Painting"}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
                    {"Transform your home with our expert interior and exterior painting services. Quality finishes that last."}
                  </p>
                  <Link to="/residential-painting" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline underline-offset-4 group/link">
                    {"View Details"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 group-hover/link:translate-x-1 transition-transform">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="group relative" style={{animationDelay: "100ms"}}>
              <div className="bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 shadow-soft hover:shadow-medium transition-all duration-400 h-full">
                <div className="relative h-48 md:h-52 overflow-hidden">
                  <Image src="/assets/optimized/drywall-work-CszORa0v.cc87cd7b49.webp" alt="Drywall Installation" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg font-display shadow-md">
                    {"02"}
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-[#faa619] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hammer w-5 h-5 text-white">
                        <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" />
                        <path d="m18 15 4-4" />
                        <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
                      </svg>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold font-display text-foreground">
                      {"Drywall Installation"}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
                    {"Complete drywall installation and texturing for new construction and remodels. Seamless results every time."}
                  </p>
                  <Link to="/drywall-installation" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline underline-offset-4 group/link">
                    {"View Details"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 group-hover/link:translate-x-1 transition-transform">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="group relative" style={{animationDelay: "200ms"}}>
              <div className="bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/30 shadow-soft hover:shadow-medium transition-all duration-400 h-full">
                <div className="relative h-48 md:h-52 overflow-hidden">
                  <Image src="/assets/optimized/exterior-painting-BLV8y_gb.a53d293bd2.webp" alt="Drywall Repair" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg font-display shadow-md">
                    {"03"}
                  </div>
                </div>
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-[#faa619] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wrench w-5 h-5 text-white">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold font-display text-foreground">
                      {"Drywall Repair"}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
                    {"Expert repair for holes, cracks, and water damage. We restore your walls to like-new condition."}
                  </p>
                  <Link to="/drywall-repair" className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:underline underline-offset-4 group/link">
                    {"View Details"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 group-hover/link:translate-x-1 transition-transform">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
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
          <ServicesTabs />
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
              <div>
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
      <section id="free-quote" className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-stretch">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated hidden lg:block">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3139.0486572337827!2d-122.56252529999999!3d38.1158024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085bbf1467374fd%3A0x3ac186ff98ceb8dd!2sTRADESMAN%20Painting%20%26%20Drywall!5e0!3m2!1sen!2sin!4v1796251299268!5m2!1sen!2sin" width="100%" height="100%" allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Tradesman Painting & Drywall Location" className="w-full h-full min-h-[500px]" style={{border: "0px"}} />
            </div>
            <div>
              <span className="section-badge">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {"Request a Quote"}
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4 mb-3 md:mb-4">
                {"Get Your "}
                <span className="section-title-accent">
                  {"Free Quote"}
                </span>
              </h2>
              <p className="text-muted-foreground text-sm md:text-base mb-6 md:mb-8">
                {"Fill out the form below and we'll provide you with a detailed, no-obligation quote for your project within 24 hours."}
              </p>
              <InquiryForm source="Home Page" className="space-y-4 md:space-y-6" submitLabel="Get Free Quote"
                footer={
                <p className="text-xs md:text-sm text-muted-foreground text-center">
                  {"No obligation • Response within 24 hours • 100% Free"}
                </p>
                }
                buttonClassName="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-lg px-4 py-2 btn-primary w-full h-11 md:h-12 text-base">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="fullName">
                    {"Full Name"}
                  </label>
                  <input className="flex w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white border-gray-300 h-11 md:h-12" id="fullName" required name="name" autoComplete="name" maxLength={120} placeholder="Enter your full name" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                      {"Email Address"}
                    </label>
                    <input type="email" className="flex w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white border-gray-300 h-11 md:h-12" id="email" required name="email" autoComplete="email" maxLength={254} placeholder="Enter your email" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="phone">
                      {"Phone Number"}
                    </label>
                    <input type="tel" className="flex w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white border-gray-300 h-11 md:h-12" id="phone" name="phone" autoComplete="tel" maxLength={50} placeholder="Enter your phone" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="service">
                    {"Service Required"}
                  </label>
                  <select id="service" name="service" required defaultValue="" className="flex w-full items-center justify-between rounded-md border px-3 py-2 text-sm bg-white border-gray-300 h-11 md:h-12 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                    <option value="" disabled>Select a service</option>
                    <option value="Cabinet Refinishing">
                      {"Cabinet Refinishing"}
                    </option>
                    <option value="Drywall Installation or Replacement">
                      {"Drywall Installation or Replacement"}
                    </option>
                    <option value="Fixture Refinishing">
                      {"Fixture Refinishing"}
                    </option>
                    <option value="Interior Painting">
                      {"Interior Painting"}
                    </option>
                    <option value="Interior Staining">
                      {"Interior Staining"}
                    </option>
                    <option value="Wall Finish Repair">
                      {"Wall Finish Repair"}
                    </option>
                    <option value="Wall Texturing">
                      {"Wall Texturing"}
                    </option>
                    <option value="Deck Refinishing">
                      {"Deck Refinishing"}
                    </option>
                    <option value="Drywall Repair">
                      {"Drywall Repair"}
                    </option>
                    <option value="Exterior Painting">
                      {"Exterior Painting"}
                    </option>
                    <option value="Exterior Staining">
                      {"Exterior Staining"}
                    </option>
                    <option value="Wall Patching">
                      {"Wall Patching"}
                    </option>
                    <option value="Wall Finish Installation or Replacement">
                      {"Wall Finish Installation or Replacement"}
                    </option>
                    <option value="Wallpaper Removal">
                      {"Wallpaper Removal"}
                    </option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="location">
                    {"Location"}
                  </label>
                  <input className="flex w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-white border-gray-300 h-11 md:h-12" id="location" required name="location" autoComplete="street-address" maxLength={250} placeholder="Enter your city or address" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="message">
                    {"Message (Optional)"}
                  </label>
                  <textarea className="flex w-full rounded-md border px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-white border-gray-300 min-h-[100px] resize-none" id="message" name="message" maxLength={5000} placeholder="Tell us about your project..." />
                </div>
              </InquiryForm>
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
      <section className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <FaqSlider faqs={faqs} />
        </div>
      </section>
    </main>
  );
}
