import Image from "../components/Image.jsx";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/interior-painting.css";

const faqs = [
  {
    question: "Q1. Why should homeowners consider interior painting in Marin County?",
    answer: "Interior painting in Marin County helps homeowners refresh their living spaces, improve room aesthetics, and maintain attractive wall finishes. Tradesman Painting & Drywall focuses on proper surface preparation, smooth paint application, and clean finishing to help create comfortable and appealing interiors.",
  },
  {
    question: "Q2. What does interior painting in Marin County, CA, typically include?",
    answer: "Interior painting in Marin County, CA, typically includes painting walls, ceilings, and other interior surfaces. Tradesman Painting & Drywall focuses on preparing surfaces, addressing minor imperfections, applying suitable paint, and creating consistent finishes throughout residential spaces.",
  },
  {
    question: "Q3. How often should homeowners schedule interior painting in Marin County?",
    answer: "Interior painting in Marin County may become necessary every few years, depending on room usage, paint quality, moisture exposure, and everyday wear. Tradesman Painting & Drywall helps homeowners refresh faded, scratched, or damaged walls to maintain a clean and attractive indoor environment.",
  },
  {
    question: "Q4. How can interior painting in Marin County, CA, improve the appearance of a home?",
    answer: "Interior painting in Marin County, CA, can brighten rooms, update outdated color schemes, and create a more coordinated appearance throughout the home. Tradesman Painting & Drywall helps homeowners select suitable finishes and refresh interior surfaces to complement their living spaces.",
  },
  {
    question: "Q5. What should homeowners do before scheduling interior painting in Marin County?",
    answer: "Interior painting in Marin County requires some preparation, including moving furniture, protecting floors, removing wall decorations, and identifying areas that need repairs. Tradesman Painting & Drywall focuses on surface preparation to support even paint coverage and a consistent finish.",
  },
  {
    question: "Q6. How do homeowners choose paint colors for interior painting in Marin County, CA?",
    answer: "Interior painting in Marin County, CA, offers opportunities to create different moods through carefully selected colors. Homeowners should consider natural lighting, room size, furniture, and existing décor before choosing shades. Tradesman Painting & Drywall helps create refreshed interiors with coordinated color choices.",
  },
  {
    question: "Q7. Can interior painting in Marin County help refresh older homes?",
    answer: "Interior painting in Marin County can refresh older homes by covering worn finishes, updating outdated colors, and improving the appearance of walls and ceilings. Tradesman Painting & Drywall addresses surface imperfections and applies fresh coatings to help homeowners maintain attractive interior spaces.",
  },
];

export default function InteriorPainting() {
  useEffect(() => {
    document.title = "Interior Painting Marin County, CA | Professional Painting Services";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "Looking for professional interior painting in Marin County, CA? Get quality interior painting services from experienced painters for your home or property.";
  }, []);

  return (
    <main className="interior-page">
      <section className="interior-hero">
        <div className="interior-hero__image" aria-hidden="true" />
        <div className="interior-hero__shade" aria-hidden="true" />
        <div className="interior-wrap interior-hero__content">
          <div className="interior-hero__copy">
            <h1>Professional Interior Painting in Marin County, CA</h1>
            <p>Paint turns a space around quickly. It brightens shadowy spots, hides scuffs, and gives your house a fresh feel. Beyond looks, a new coat seals up your walls and ceilings against everyday dings and scrapes.</p>
            <p>Thinking about painting your Marin County home? Keep things simple. Walk around and check for wall damage. Find colors you actually want to look at every day. Pick a sheen that holds up to your family's routine. Doing thorough prep work early on keeps the whole project running smoothly.</p>
          </div>
        </div>
      </section>

      <section className="interior-routines">
        <div className="interior-wrap interior-routines__grid">
          <div>
            <h2>Residential Painting Built Around Your Routines</h2>
            <p>Different spaces take different kinds of abuse. Living rooms work great with warm tones that feel open when guests visit. Bedrooms usually call for low-key, calm colors that help you wind down. High-traffic spots like hallways and kitchens need durable paint that scrubs down without fading or peeling.</p>
            <p>At Tradesman Painting &amp; Drywall, we focus on the core steps that make paint last. We take time on surface prep, apply even coats, and cut clean lines along your baseboards. Looking to touch up a single room? Or repaint your entire floor plan? We make sure the finished job looks sharp.</p>
          </div>
          <figure className="interior-routines__photo"><Image src="/assets/optimized/interior-repaints-1-CVo_xODD.52b4529d2e.webp" alt="" loading="lazy" /></figure>
        </div>
      </section>

      <section className="interior-process interior-wrap">
        <div className="interior-section-head">
          <h2>What Goes into a Quality Interior Paint Job?</h2>
          <p>Good painting isn't just rolling paint over dirty walls. If you skip preparation, new paint peels off sooner than it should.</p>
        </div>
        <div className="interior-steps interior-source-steps">
          <article className="interior-step"><h3>Wall and Ceiling Prep:</h3><p>We inspect every room top to bottom. We search for thin cracks, old flaking paint, and small nail holes. Next, we scrub dirty spots, patch holes, and sand everything down flat.</p></article>
          <article className="interior-step"><h3>Drywall Repair First:</h3><p>Bad drywall ruins expensive paint. Dents, gouges, and deep cracks require joint compound, careful sanding, and proper texture work. Getting the surface flat first keeps old repairs hidden.</p></article>
          <article className="interior-step"><h3>Paint and Finish Application:</h3><p>Flat, eggshell, satin, and semi-gloss handle sunlight and cleaning differently. We match the right roller naps and brushes to each wall so you get full coverage without ugly streaks or drips.</p></article>
        </div>
      </section>

      <section className="interior-color">
        <div className="interior-wrap interior-color__grid">
          <div className="interior-color__image"><Image src="/assets/optimized/interior-painting-DWIn7a9u.7b152e408a.webp" alt="" loading="lazy" /></div>
          <div className="interior-color__copy">
            <h2>Painting Your Home in Marin County</h2>
            <p>Homes in Marin County feature all kinds of unique floor plans and light conditions. Plenty of local homeowners pick pale, airy tones to bounce daylight around. Others use dark accent walls to give a specific room some extra personality.</p>
            <p>Want a solid tip before buying paint cans? Put sample patches on two or three walls. Watch how the color changes from early morning light to late afternoon shade. Look at how view lines connect adjacent rooms, too. Using matching undertones pulls your layout together without making every wall look identical.</p>
          </div>
        </div>
      </section>

      <section className="interior-exterior">
        <div className="interior-wrap interior-exterior__inner">
          <div><h2>Interior and Exterior Work Together</h2></div>
          <div>
            <p>Fresh indoor paint makes home life feel brand new. Exterior paint does something even bigger as it shields your siding from harsh weather. High-quality outdoor paint keeps out winter rain, summer sun, and damp coastal air.</p>
            <p>Does your property need attention inside and out? Tackling both jobs at the same time cuts down on setup hassle. It simplifies your schedule and gets all your home painting wrapped up in one go.</p>
          </div>
        </div>
      </section>

      <section className="interior-contact">
        <div className="interior-wrap interior-contact__inner">
          <div>
            <h2>Book Your Painting Consultation</h2>
            <p>A new coat of paint gives your house a clean start. Whether you need minor drywall patches or a total interior overhaul, good planning gets you the look you want.</p>
            <p>Reach out to Tradesman Painting &amp; Drywall today. We can talk through your ideas and schedule a time to look over your project in Marin County, CA.</p>
          </div>
          <div className="interior-contact__actions">
            <a href="tel:+14155044968">Call Us: (415) 504-4968</a>
            <a href="mailto:tradesmanpainting@gmail.com">Email Us: tradesmanpainting@gmail.com</a>
            <span>Address</span>
            <span>1530 Armstrong Ave #54, Novato, CA</span>
            <span>Warehouse: 101 Renaissance Road, Novato, CA 94945</span>
          </div>
        </div>
      </section>

      <section className="interior-faq interior-wrap">
        <div className="interior-faq__heading"><h2>Frequently Asked Questions</h2></div>
        <div className="interior-faq__list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary><span>{faq.question}</span><b aria-hidden="true">+</b></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
