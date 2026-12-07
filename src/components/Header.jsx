import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function navCls(pathname, to) {
  const active = pathname === to;
  return active
    ? "font-[500] transition-colors text-primary"
    : "font-[500] transition-colors text-black hover:text-primary";
}

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm shadow-soft">
      <div className="container mx-auto px-4 md:px-8 lg:px-20">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className={navCls(pathname, "/")}>
            <img src="/assets/tradesman-logo-_KXd-znu.png" alt="Tradesman Painting & Drywall" className="h-12 md:h-16 lg:h-20 w-auto" />
          </Link>
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className={navCls(pathname, "/")}>
              {"Home"}
            </Link>
            <Link to="/about" className={navCls(pathname, "/about")}>
              {"About"}
            </Link>
            <Link to="/services" className={navCls(pathname, "/services")}>
              {"Services"}
            </Link>
            <Link to="/projects" className={navCls(pathname, "/projects")}>
              {"Projects"}
            </Link>
            <Link to="/testimonials" className={navCls(pathname, "/testimonials")}>
              {"Testimonials"}
            </Link>
            <a href="https://blog.tradesmanpainting.com" className="font-[500] transition-colors text-black hover:text-primary" target="_blank" rel="noopener noreferrer">
              {"Blog"}
            </a>
            <Link to="/contact" className={navCls(pathname, "/contact")}>
              {"Contact"}
            </Link>
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+14065550120" className="flex items-center gap-2 text-foreground font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 text-primary">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {"(415) 504-4968"}
            </a>
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-lg h-10 px-4 py-2 btn-primary" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-:r0:" data-state="closed">
              {"Get Quote"}
            </button>
          </div>
          <button onClick={() => setOpen((o) => !o)} className="lg:hidden p-2" aria-label="Toggle menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu w-6 h-6 text-foreground">
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden flex flex-col gap-4 px-6 py-4 bg-white border-t">
          <Link to="/" onClick={() => setOpen(false)} className="font-[500] text-black">Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="font-[500] text-black">About</Link>
          <Link to="/services" onClick={() => setOpen(false)} className="font-[500] text-black">Services</Link>
          <Link to="/projects" onClick={() => setOpen(false)} className="font-[500] text-black">Projects</Link>
          <Link to="/testimonials" onClick={() => setOpen(false)} className="font-[500] text-black">Testimonials</Link>
          <a href="https://blog.tradesmanpainting.com" onClick={() => setOpen(false)} className="font-[500] text-black">Blog</a>
          <Link to="/contact" onClick={() => setOpen(false)} className="font-[500] text-black">Contact</Link>
        </nav>
      )}
    </header>
  );
}
