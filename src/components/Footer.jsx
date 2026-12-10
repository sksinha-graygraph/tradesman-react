import Image from "./Image.jsx";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative text-white">
      <div className="absolute inset-0 z-0">
        {/* <Image src="/assets/optimized/footer-bg-BaFKJ23i.916090b6e5.webp" alt="" className="w-full h-full object-cover" /> */}
        <div className="absolute inset-0 bg-foreground/85" />
      </div>
      <div className="container mx-auto px-4 md:px-8 lg:px-20 py-8 md:py-12 border-b border-white/10 relative z-10">
        <div className="flex flex-col items-center gap-6 md:gap-8 lg:flex-row lg:justify-between">
          <a href="/" className="shrink-0"><Image src="/assets/optimized/tradesman-logo-_KXd-znu.746958b542.webp" alt="Tradesman Painting & Drywall" sizes="180px" className="h-14 md:h-16 lg:h-20 w-auto object-contain brightness-0 invert" /></a>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full lg:w-auto max-w-md">
            <div className="relative flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <input type="email" className="flex w-full rounded-md border px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm pl-12 bg-white/5 border-white/10 text-white placeholder:text-white/50 h-11 md:h-12" placeholder="Your Email" />
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground hover:scale-105 hover:shadow-lg px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground whitespace-nowrap h-11 md:h-12">
              {"Subscribe Now"}
            </button>
          </div>
          <div className="flex gap-2 md:gap-3">
            <a href="https://www.facebook.com/perrytradesmanpainting/" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook w-4 h-4 md:w-5 md:h-5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="#" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-4 h-4 md:w-5 md:h-5">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="https://www.youtube.com/@PerryTradesman" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube w-4 h-4 md:w-5 md:h-5">
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </a>
            <a href="https://www.yelp.com/biz/tradesman-painting-and-drywall-novato" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5">
                <path d="M12.14 13.13c-.23-.28-.54-.42-.89-.42-.17 0-.34.04-.5.11l-3.21 1.44c-.44.2-.74.56-.83 1-.09.44.03.88.33 1.21.59.65 1.23 1.26 1.91 1.82.34.28.77.42 1.21.42.14 0 .28-.01.42-.05.58-.14 1.03-.54 1.23-1.1l.77-2.15c.14-.39.09-.81-.14-1.15-.24-.34-.61-.54-1.01-.54-.1 0-.2.01-.29.04v-.63zm-.59-1.96c.35-.14.64-.42.79-.78.15-.36.15-.76 0-1.12l-1.34-3.19c-.21-.5-.61-.85-1.12-.97-.51-.12-1.04.01-1.45.35-.8.66-1.53 1.4-2.17 2.2-.32.4-.44.91-.34 1.41.1.5.4.93.83 1.18l2.93 1.74c.29.17.62.26.95.26.32 0 .63-.09.92-.26v.18zm1.9-.18c.29.17.62.26.95.26.17 0 .34-.03.5-.08l3.24-1.09c.48-.16.86-.52 1.04-1 .18-.48.13-1.01-.14-1.44-.53-.84-1.13-1.62-1.79-2.34-.33-.36-.79-.56-1.27-.56-.27 0-.53.06-.78.18-.51.24-.88.68-1.02 1.23l-.77 3.12c-.1.39-.02.81.21 1.13.23.33.59.54.98.6l-.15-.01zm.55 2.14c-.23.33-.28.75-.14 1.14l1.34 3.79c.18.51.56.91 1.05 1.1.49.19 1.03.14 1.47-.14.87-.56 1.67-1.21 2.39-1.93.36-.36.54-.85.5-1.35-.04-.5-.29-.95-.68-1.25l-2.7-2.05c-.28-.21-.62-.32-.97-.32-.35 0-.69.11-.97.32-.29.22-.49.52-.56.86l-.73-.17zm-2.14.42c-.35 0-.66.19-.83.5-.17.31-.17.68 0 .99l1.46 2.65c.17.31.48.5.83.5.35 0 .66-.19.83-.5l1.46-2.65c.17-.31.17-.68 0-.99-.17-.31-.48-.5-.83-.5h-2.92z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-8 lg:px-20 py-10 md:py-16 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-4 md:space-y-6 col-span-2 md:col-span-1">
            <h3 className="text-base md:text-lg font-semibold">
              {"About Us"}
            </h3>
            <p className="text-white/60 leading-relaxed text-sm md:text-base">
              {"Tradesman Painting & Drywall is a trusted painting and drywall contractor serving Novato, CA and Marin County for over 38 years. We deliver quality workmanship, reliable service, and professional results on every project."}
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm md:text-base">
              {"Get Consultant"}
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right w-4 h-4">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Link>
          </div>
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-semibold">
              {"Explore Links"}
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link to="/about" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• About Us"}
                </Link>
              </li>
              <li>
                <Link to="/locations/petaluma-ca/" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Petaluma, CA"}
                </Link>
              </li>
              <li>
                <Link to="/locations/san-rafael-ca/" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"\u2022 San Rafael, CA"}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Our Services"}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Latest Projects"}
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Testimonials"}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"\u2022 Blog"}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Contact Us"}
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-base md:text-lg font-semibold">
              {"Our Services"}
            </h3>
            <ul className="space-y-2 md:space-y-3">
              <li>
                <Link to="/residential-painting" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Residential Painting"}
                </Link>
              </li>
              <li>
                <Link to="/drywall-installation" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Drywall Installation"}
                </Link>
              </li>
              <li>
                <Link to="/drywall-repair" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Drywall Repair"}
                </Link>
              </li>
              <li>
                <Link to="/interior-painting" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• Interior Painting"}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/60 hover:text-white transition-colors text-sm md:text-base">
                  {"• All Services"}
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4 md:space-y-6 col-span-2 md:col-span-1">
            <h3 className="text-base md:text-lg font-semibold">
              {"Contact Us"}
            </h3>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm md:text-base">
                <span className="text-primary">
                  {"📍"}
                </span>
                <div>
                  <div>
                    {"1530 Armstrong Ave #54"}
                  </div>
                  <div>
                    {"Novato, CA"}
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm md:text-base">
                <span className="text-primary">
                  {"🏢"}
                </span>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">
                    {"Warehouse"}
                  </div>
                  <div>
                    {"101 Renaissance Road"}
                  </div>
                  <div>
                    {"Novato, CA 94945"}
                  </div>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm md:text-base">
                <span className="text-primary">
                  {"📞"}
                </span>
                <a href="tel:+14155044968" className="text-white/60 hover:text-white transition-colors">
                  {"(415) 504-4968"}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm md:text-base">
                <span className="text-primary">
                  {"✉"}
                </span>
                <a href="mailto:tradesmanpainting@gmail.com" className="text-white/60 hover:text-white transition-colors">
                  {"tradesmanpainting@gmail.com"}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 md:px-8 lg:px-20 py-4 md:py-6">
          <div className="flex items-center justify-center text-center">
            <p className="text-white/40 text-xs md:text-sm">
              {"© Copyright 2026 By Tradesman Painting & Drywall. All Rights Reserved."}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
