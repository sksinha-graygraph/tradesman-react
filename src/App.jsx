import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import ResidentialPainting from "./pages/ResidentialPainting.jsx";
import InteriorPainting from "./pages/InteriorPainting.jsx";
import PetalumaLocation from "./pages/PetalumaLocation.jsx";
import DrywallInstallation from "./pages/DrywallInstallation.jsx";
import DrywallRepair from "./pages/DrywallRepair.jsx";
import Projects from "./pages/Projects.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import titles from "./routes.json";

const routes = [
  { path: "/", Component: Home },
  { path: "/about", Component: About },
  { path: "/services", Component: Services },
  { path: "/residential-painting", Component: ResidentialPainting },
  { path: "/interior-painting", Component: InteriorPainting },
  { path: "/locations/petaluma-ca/", Component: PetalumaLocation },
  { path: "/drywall-installation", Component: DrywallInstallation },
  { path: "/drywall-repair", Component: DrywallRepair },
  { path: "/projects", Component: Projects },
  { path: "/testimonials", Component: Testimonials },
  { path: "/blog", Component: Blog },
  { path: "/contact", Component: Contact },
];

export default function App() {
  const { pathname } = useLocation();

  // Scroll to top and set the page title on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
    if (titles[pathname]) document.title = titles[pathname];
  }, [pathname]);

  // These three landing pages carry their own footer inside the page content
  const ownFooter = ["/residential-painting", "/drywall-installation", "/drywall-repair"].includes(pathname);

  return (
    <>
      <Header />
      <Routes>
        {routes.map(({ path, Component }) => (
          <Route key={path} path={path} element={<Component />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!ownFooter && <Footer />}
    </>
  );
}
