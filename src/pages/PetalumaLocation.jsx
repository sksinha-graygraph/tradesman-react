import Image from "../components/Image.jsx";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/interior-painting.css";
import "../styles/petaluma-location-shared.css";

const faqs = [
  {
    question: "Q1. What services do painting contractors in Petaluma provide for residential properties?",
    answer: "Painting contractors in Petaluma provide residential painting solutions, including interior painting, exterior painting, wall preparation, trim painting, and drywall repair. Tradesman Painting & Drywall helps homeowners refresh their living spaces, improve curb appeal, and maintain painted surfaces through suitable painting and preparation services.",
  },
  {
    question: "Q2. How do painting contractors in Petaluma prepare walls before applying paint?",
    answer: "Painting contractors in Petaluma typically inspect walls, remove loose paint, clean surfaces, fill holes, repair minor cracks, and sand uneven areas before painting. Tradesman Painting & Drywall recognizes the importance of proper preparation because smooth surfaces help create an even finish and support better paint adhesion.",
  },
  {
    question: "Q3. Can painting contractors in Petaluma handle both interior and exterior house painting?",
    answer: "Yes, painting contractors in Petaluma can address interior and exterior painting requirements for residential properties. Tradesman Painting & Drywall offers painting solutions that help homeowners update interior rooms, refresh exterior surfaces, improve property appearance, and maintain painted areas against everyday wear and weather exposure.",
  },
  {
    question: "Q4. How can Petaluma painting contractors help improve my home's curb appeal?",
    answer: "Petaluma painting contractors can refresh exterior walls, siding, trim, doors, and other painted surfaces with suitable colors and proper preparation. Tradesman Painting & Drywall helps homeowners understand how exterior painting can complement architectural features, address faded finishes, and give residential properties a cleaner, more welcoming appearance.",
  },
  {
    question: "Q5. Do Petaluma painting contractors offer drywall repair before painting?",
    answer: "Many Petaluma painting contractors provide drywall repair as part of their residential painting solutions. Tradesman Painting & Drywall addresses common wall concerns such as small holes, cracks, dents, and damaged sections. Repairing these imperfections before painting helps create smoother surfaces and a more consistent final appearance.",
  },
  {
    question: "Q6. What should homeowners consider when choosing Petaluma painting contractors?",
    answer: "Homeowners should consider residential painting experience, surface preparation methods, available services, communication, project scheduling, and estimate details. Tradesman Painting & Drywall encourages property owners to discuss their painting requirements, surface conditions, preferred finishes, and project expectations before starting work.",
  },
  {
    question: "Q7. How can I request a painting estimate from painting contractors in Petaluma?",
    answer: "You can request an estimate by discussing your property's painting requirements, the areas that need attention, and any necessary drywall repairs. Tradesman Painting & Drywall can help you explore suitable painting solutions, understand the project scope, and arrange a consultation for your Petaluma home's interior or exterior painting needs.",
  },
];

export default function PetalumaLocation() {
  useEffect(() => {
    document.title = "Painting Contractors Petaluma, CA | Professional Local Painters";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "Looking for reliable painting contractors in Petaluma, CA? Get professional residential and commercial painting services with quality workmanship and lasting results.";
  }, []);

  return (
    <main className="interior-page petaluma-matched-page">
      <section className="interior-hero">
        <div className="interior-hero__image" aria-hidden="true" style={{ backgroundImage: "url('/assets/optimized/exterior-painting-tfteCfKm.da96bbb51d.webp')" }} />
        <div className="interior-hero__shade" aria-hidden="true" />
        <div className="interior-wrap interior-hero__content">
          <div className="interior-hero__copy">
            <h1>Professional Painting Services by Trusted <em>Petaluma Painting Contractors</em></h1>
            <p>Fresh paint changes everything. It brightens up dark rooms, shields outer siding from bad weather, and makes your whole house feel clean again. But getting crisp results isn't just about waving a brush around. Homeowners searching for painting contractors in Petaluma should look closely at wall prep, paint quality, and local experience before getting started.</p>
            <p>Houses across Petaluma aren't all built the same. You'll find century-old historic homes, post-war neighborhoods, and newly built developments side by side. Every building material, from old wood siding to fresh stucco, handles weather differently. Tradesman Painting &amp; Drywall works with local homeowners to keep their living spaces sturdy, protected, and sharp.</p>
          </div>
        </div>
      </section>

      <section className="interior-intro interior-wrap">
        <div className="interior-intro__heading"><h2>Residential Painting Services for Petaluma Homes</h2></div>
        <div className="interior-intro__body">
          <p>A good paint job takes real prep work. If you skip cleaning or priming, the fresh coat simply won't stick for long. Whether you're repainting a quiet reading nook or updating your home's exterior, top Petaluma painting contractors can help you plan the project from start to finish.</p>
          <p>Here is what a typical job involves:</p>
          <ul className="petaluma-source-list"><li>Power washing dirt, moss, and grime off outer walls</li><li>Scraping away dry, peeling paint flakes</li><li>Patching up tiny cracks and old nail holes</li><li>Sanding rough spots down until they're smooth</li><li>Coating raw surfaces with high-grip primer</li><li>Rolling on durable topcoats that last for years</li></ul>
          <p>We also help you pick shades that match your existing trim, hardwood floors, lights, and furniture layout.</p>
        </div>
      </section>

      <section className="interior-routines">
        <div className="interior-wrap interior-routines__grid">
          <div>
            <h2>Interior House Painting &amp; Room Updates</h2>
            <p>You don't need a massive, expensive remodel to change how your home feels. A few cans of fresh interior paint can pull light into dim spaces, make cozy family rooms feel warmer, or clean up high-traffic hallways.</p>
            <p>Our crew takes care of:</p>
            <ul className="petaluma-source-list"><li>Living rooms, dens, and family gathering spots</li><li>Master bedrooms, kids' rooms, and guest spaces</li><li>Kitchen walls and dining areas</li><li>Hallways, stairwells, and entryways</li><li>Baseboards, doors, window trim, and ceilings</li></ul>
            <p>Room use dictates the finish. Kitchens and hallways get splashed and scuffed, so they need tough, washable paints. Bedrooms and sitting rooms usually look better with soft, flat finishes.</p>
          </div>
          <figure className="interior-routines__photo"><Image src="/assets/optimized/interior-repaints-3-C4bWQ3lW.9f163c8845.webp" alt="" loading="lazy" /></figure>
        </div>
      </section>

      <section className="interior-color">
        <div className="interior-wrap interior-color__grid">
          <div className="interior-color__image"><Image src="/assets/optimized/exterior-painting-1.6bb8710db0.webp" alt="" loading="lazy" /></div>
          <div className="interior-color__copy">
            <h2>Exterior Painting Built for Petaluma Weather</h2>
            <p>Petaluma weather takes a toll on house exteriors. Rainy winters, hot summer sun, and steady wind eventually cause paint to fade, chalk, or flake off entirely. Once that happens, bare siding gets exposed to water damage.</p>
            <p>When choosing painting contractors in Petaluma, consider the current state of your siding, trim, and doors. Thorough prep helps the new coat hold tight against the elements over time.</p>
            <p>Our exterior process includes:</p>
            <ul className="petaluma-source-list"><li>Scrubbing away surface grime and buildup</li><li>Scraping off every bit of flaking paint</li><li>Sanding wood smooth to prevent future peeling</li><li>Fixing damaged trim pieces or siding boards</li><li>Applying tough, weather-resistant primers and paints</li></ul>
            <p>Whether you prefer low-key earth tones or bold accent colors, we'll help you pick a palette that fits your neighborhood's style.</p>
          </div>
        </div>
      </section>

      <section className="interior-process interior-wrap">
        <div className="interior-section-head"><h2>Drywall Repair &amp; Surface Preparation</h2></div>
        <div className="petaluma-drywall-copy">
          <p>Painting over bad drywall just highlights the flaws. Dents, nail pops, old cracks, and rough patch jobs show through new paint clear as day. Fixing wall damage first is the only way to get a smooth, seamless finish.</p>
          <p>We handle all the prep, starting with patching holes, filling hairline cracks, rebuilding dented corners, and sanding everything flat. Tradesman Painting &amp; Drywall fixes these wall flaws before rolling on primer.</p>
          <h2>Common Signs You Need Drywall Fixes:</h2>
          <ul className="petaluma-source-list"><li>Holes from stray door handles or moving furniture</li><li>Hairline cracks near door frames and ceiling corners</li><li>Deep dents in busy hallways or kids' play areas</li><li>Rough, uneven spots left behind by past DIY repairs</li><li>Flaking tape or popped drywall screws</li></ul>
          <p>Taking care of these wall issues early saves time and guarantees a far cleaner final look.</p>
        </div>
      </section>

      <section className="interior-exterior">
        <div className="interior-wrap interior-exterior__inner">
          <div><h2>Choosing the Right Petaluma Painting Team</h2></div>
          <div>
            <p>No two properties need the same treatment. Before hiring a crew, look at the size of your space, check for wall damage, and think about the exact finish you want.</p>
            <p>Experienced Petaluma painting contractors explain what prep work is needed, help you choose materials, and give clear timelines from day one. Tradesman Painting &amp; Drywall focuses on straightforward communication and solid craft, taking the stress out of home maintenance.</p>
          </div>
        </div>
      </section>

      <section className="interior-contact">
        <div className="interior-wrap interior-contact__inner">
          <div>
            <h2>Refresh Your Petaluma Home Today</h2>
            <p>A smart painting plan protects your house while making it a much nicer place to live. From interior room refreshes to full exterior coats and drywall patching, we handle all the details.</p>
          </div>
          <div className="interior-contact__actions"><p><Link to="/contact">Reach out to Tradesman Painting &amp; Drywall today. Request a free project estimate or set up a quick consultation for your upcoming painting or drywall repairs!</Link></p></div>
        </div>
      </section>

      <section className="interior-faq interior-wrap">
        <div className="interior-faq__heading"><h2>Frequently Asked Questions</h2></div>
        <div className="interior-faq__list">{faqs.map((faq) => <details key={faq.question}><summary><span>{faq.question}</span><b aria-hidden="true">+</b></summary><p>{faq.answer}</p></details>)}</div>
      </section>
    </main>
  );
}
