import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import { pageTitles, pageDescriptions, defaultDescription, canonicalPath, canonicalUrl } from "./data/site.js";

const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const ResidentialPainting = lazy(() => import("./pages/ResidentialPainting.jsx"));
const InteriorPainting = lazy(() => import("./pages/InteriorPainting.jsx"));
const PetalumaLocation = lazy(() => import("./pages/PetalumaLocation.jsx"));
const SanRafaelLocation = lazy(() => import("./pages/SanRafaelLocation.jsx"));
const DrywallInstallation = lazy(() => import("./pages/DrywallInstallation.jsx"));
const DrywallRepair = lazy(() => import("./pages/DrywallRepair.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const Testimonials = lazy(() => import("./pages/Testimonials.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Blog = lazy(() => import("./pages/Blog.jsx"));

const routes = [
  { path: "/", Component: Home },
  { path: "/about", Component: About },
  { path: "/services", Component: Services },
  { path: "/residential-painting", Component: ResidentialPainting },
  { path: "/interior-painting", Component: InteriorPainting },
  { path: "/locations/petaluma-ca/", Component: PetalumaLocation },
  { path: "/locations/san-rafael-ca/", Component: SanRafaelLocation },
  { path: "/drywall-installation", Component: DrywallInstallation },
  { path: "/drywall-repair", Component: DrywallRepair },
  { path: "/projects", Component: Projects },
  { path: "/testimonials", Component: Testimonials },
  { path: "/blog", Component: Blog },
  { path: "/contact", Component: Contact },
];

export default function App() {
  const { pathname } = useLocation();
  const preferredPath = canonicalPath(pathname);

  // Scroll to top and set the page title on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
    const title = pageTitles[preferredPath];
    const url = canonicalUrl(pathname);
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
    document.querySelector('meta[name="twitter:url"]').content = url;
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[name="twitter:title"]').content = title;
    const description = pageDescriptions[preferredPath] ?? defaultDescription;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[name="twitter:description"]').content = description;
  }, [pathname, preferredPath]);

  // These three landing pages carry their own footer inside the page content
  const ownFooter = ["/residential-painting", "/drywall-installation", "/drywall-repair"].includes(preferredPath);

  return (
    <>
      <Header />
      <Suspense fallback={<main className="pt-24 min-h-screen container mx-auto px-4" role="status">Loading page…</main>}>
        <Routes>
          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      {!ownFooter && <Footer />}
    </>
  );
}
