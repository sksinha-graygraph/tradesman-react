import Image from "../components/Image.jsx";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const embedUrl = "https://app.trysoro.com/api/embed/08f1ae0d-7488-4c31-8ea8-d9ea7a9ee30c";

export default function Blog() {
  const blogRef = useRef(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const container = blogRef.current;
    const script = document.createElement("script");
    script.src = embedUrl;
    script.defer = true;
    script.onerror = () => setLoadError(true);

    // Wait one tick so StrictMode's initial cleanup cancels the first load.
    const timeout = window.setTimeout(() => document.body.appendChild(script), 0);

    return () => {
      window.clearTimeout(timeout);
      script.onerror = null;
      script.remove();
      container.replaceChildren();
    };
  }, []);

  return (
    <main>
      <section className="relative pt-24 pb-24 lg:pt-40 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/assets/optimized/about-banner-rZeUWmLP.562885279f.webp" loading="eager" fetchPriority="high" sizes="100vw" alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-foreground/85" />
        </div>
        <div className="container mx-auto px-4 md:px-8 lg:px-20 relative z-10 text-center text-white">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-display">Blog</h1>
          <nav aria-label="Breadcrumb" className="flex justify-center items-center gap-2 mt-4 text-sm">
            <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
            <span aria-hidden="true" className="text-white/60">/</span>
            <span aria-current="page" className="font-medium">Blog</span>
          </nav>
        </div>
      </section>
      <section aria-label="Blog articles" className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4 md:px-8 lg:px-20">
          {loadError && (
            <p role="alert" className="text-center text-muted-foreground">
              We couldn't load the blog articles. Please refresh the page to try again.
            </p>
          )}
          <div id="soro-blog" ref={blogRef} />
        </div>
      </section>
    </main>
  );
}
