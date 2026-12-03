import { Link } from "react-router-dom";

import FaqSlider from "../components/FaqSlider.jsx";
import InquiryForm from "../components/InquiryForm.jsx";
import faqs from "../data/faq.js";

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

export default function Contact() {
  return (
    <main>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/assets/contact-banner-CpXDc9bf.jpg" alt="" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="absolute inset-0 overflow-hidden z-[1]">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-20 relative z-10">
          <div className="text-center text-white">
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">
              {"Contact Us"}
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
                  {"Contact"}
                </span>
              </div>
            </nav>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background" />
      </section>
      <section id="contact" className="py-12 md:py-20 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-muted/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent opacity-80" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/60 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-white/50 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10">
          <div className="text-center mb-8 md:mb-16">
            <span className="section-badge mx-auto">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {"Get In Touch"}
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display mt-4">
              {"Contact "}
              <span className="section-title-accent">
                {"Us Today"}
              </span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            <div className="feature-card p-4 md:p-6">
              <h3 className="text-xl md:text-2xl font-bold font-display mb-4 md:mb-6">
                {"Send Us a Message"}
              </h3>
              <InquiryForm source="Contact Us" className="space-y-3 md:space-y-4" submitLabel="Send Message"
                buttonClassName="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-lg h-10 px-4 py-2 btn-primary w-full md:w-auto">
                <input name="name" aria-label="Your Name" autoComplete="name" maxLength={120} className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-background border-border h-11 md:h-12 text-sm md:text-base" placeholder="Your Name" required={true} />
                <input name="email" aria-label="Your Email" autoComplete="email" maxLength={254} type="email" className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-background border-border h-11 md:h-12 text-sm md:text-base" placeholder="Your Email" required={true} />
                <input name="phone" aria-label="Phone Number" autoComplete="tel" maxLength={50} type="tel" className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-background border-border h-11 md:h-12 text-sm md:text-base" placeholder="Phone Number" />
                <input name="subject" aria-label="Subject" maxLength={200} className="flex w-full rounded-md border px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-background border-border h-11 md:h-12 text-sm md:text-base" placeholder="Subject" />
                <textarea required name="message" aria-label="Your Message" maxLength={5000} className="flex min-h-[80px] w-full rounded-md border px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 bg-background border-border resize-none text-sm md:text-base" placeholder="Your Message" rows="4" />
              </InquiryForm>
            </div>
            <div className="space-y-6 md:space-y-8">
              <div>
                <h3 className="text-xl md:text-2xl font-bold font-display mb-4 md:mb-6">
                  {"Contact Information"}
                </h3>
                <p className="text-muted-foreground text-sm md:text-base mb-6 md:mb-8">
                  {"Ready to transform your space? Get in touch with us today for a free consultation and quote. We're here to answer all your questions."}
                </p>
              </div>
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-5 h-5 md:w-6 md:h-6 text-primary">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm md:text-base mb-1">
                      {"Call Us"}
                    </h4>
                    <a href="tel:+14155044968" className="text-muted-foreground text-sm md:text-base hover:text-primary transition-colors">
                      {"(415) 504-4968"}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-5 h-5 md:w-6 md:h-6 text-primary">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm md:text-base mb-1">
                      {"Email Us"}
                    </h4>
                    <a href="mailto:tradesmanpainting@gmail.com" className="text-muted-foreground text-sm md:text-base hover:text-primary transition-colors break-all">
                      {"tradesmanpainting@gmail.com"}
                    </a>
                    <br />
                    <a href="mailto:nebula@digitalguider.com" className="text-muted-foreground text-sm md:text-base hover:text-primary transition-colors break-all font-bold">
                      {"nebula@digitalguider.com"}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-5 h-5 md:w-6 md:h-6 text-primary">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm md:text-base mb-1">
                      {"Reach Us"}
                    </h4>
                    <p className="text-muted-foreground text-sm md:text-base">
                      {"1530 Armstrong Ave #54 Novato, CA"}
                    </p>
                    <p className="text-muted-foreground text-xs md:text-sm mt-1">
                      <span className="font-medium">
                        {"Warehouse:"}
                      </span>
                      {" 101 Renaissance Road Novato, CA 94945"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl md:rounded-2xl overflow-hidden h-48 md:h-64 shadow-soft">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3139.0486572337827!2d-122.56252529999999!3d38.1158024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085bbf1467374fd%3A0x3ac186ff98ceb8dd!2sTRADESMAN%20Painting%20%26%20Drywall!5e0!3m2!1sen!2sin!4v1796251299268!5m2!1sen!2sin" width="100%" height="100%" allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Tradesman Painting & Drywall Location" className="w-full h-full" style={{border: "0px"}} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          <FaqSlider />
        </div>
      </section>
    </main>
  );
}
