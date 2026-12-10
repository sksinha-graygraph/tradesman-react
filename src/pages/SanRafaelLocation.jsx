import { Link } from "react-router-dom";
import Image from "../components/Image.jsx";
import content from "../data/sanRafaelLocation.json";
import "../styles/interior-painting.css";
import "../styles/san-rafael-location.css";

const [hero, overview, drywall, interior, exterior, treatments, color, contact] = content.sections;
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: content.faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

function Paragraphs({ section, links = [] }) {
  return section.paragraphs.map((paragraph) => {
    let parts = [paragraph];
    for (const [phrase, to] of links) {
      parts = parts.flatMap((part) => {
        if (typeof part !== "string" || !part.includes(phrase)) return [part];
        const index = part.indexOf(phrase);
        return [part.slice(0, index), <Link key={phrase} to={to}>{phrase}</Link>, part.slice(index + phrase.length)];
      });
    }
    return <p key={paragraph}>{parts}</p>;
  });
}

export default function SanRafaelLocation() {
  return (
    <main className="interior-page san-rafael-page">
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <section className="interior-hero">
        <div className="interior-hero__image" aria-hidden="true" />
        <div className="interior-hero__shade" aria-hidden="true" />
        <div className="interior-wrap interior-hero__content">
          <div className="interior-hero__copy">
            <h1><em>Painters in San Rafael, CA</em> for Homes and Remodels</h1>
            <Paragraphs section={hero} links={[["Tradesman Painting & Drywall", "/"]]} />
            <div className="interior-actions">
              <Link to="/contact" className="interior-button">Get a Free Quote <span aria-hidden="true">↗</span></Link>
              <a href="tel:+14155044968" className="interior-call">(415) 504-4968</a>
            </div>
          </div>
        </div>
      </section>

      <section className="interior-intro interior-wrap">
        <div className="interior-intro__heading"><h2>{overview.heading}</h2></div>
        <div className="interior-intro__body"><Paragraphs section={overview} /></div>
      </section>

      <section className="interior-routines">
        <div className="interior-wrap interior-routines__grid">
          <div>
            <h2>{drywall.heading}</h2>
            <Paragraphs section={drywall} links={[["Request a service estimate", "/contact"]]} />
          </div>
          <figure className="interior-routines__photo">
            <Image src="/assets/optimized/drywall-work-CszORa0v.cc87cd7b49.webp" alt="Drywall surface preparation before painting" />
          </figure>
        </div>
      </section>

      <section className="interior-color">
        <div className="interior-wrap interior-color__grid">
          <div className="interior-color__image">
            <Image src="/assets/optimized/interior-repaints-3-C4bWQ3lW.9f163c8845.webp" alt="Freshly painted home interior" />
          </div>
          <div className="interior-color__copy">
            <h2>{interior.heading}</h2>
            <Paragraphs section={interior} />
          </div>
        </div>
      </section>

      <section className="interior-routines san-rafael-exterior">
        <div className="interior-wrap interior-routines__grid">
          <div>
            <h2>{exterior.heading}</h2>
            <Paragraphs section={exterior} links={[["Schedule your service", "/contact"]]} />
          </div>
          <figure className="interior-routines__photo">
            <Image src="/assets/optimized/exterior-painting-1.6bb8710db0.webp" alt="Painted house exterior and trim" />
          </figure>
        </div>
      </section>

      <section className="interior-exterior">
        <div className="interior-wrap interior-exterior__inner">
          <div><h2>{treatments.heading}</h2></div>
          <div><Paragraphs section={treatments} links={[["Marin County painting contractor", "/"]]} /></div>
        </div>
      </section>

      <section className="interior-color san-rafael-color">
        <div className="interior-wrap interior-color__grid">
          <div className="interior-color__image">
            <Image src="/assets/optimized/interior-result-D7Q-zQDz.a0d0139ed7.webp" alt="Coordinated paint colors and finishes in a living space" />
          </div>
          <div className="interior-color__copy">
            <h2>{color.heading}</h2>
            <Paragraphs section={color} />
          </div>
        </div>
      </section>

      <section className="interior-contact">
        <div className="interior-wrap interior-contact__inner">
          <div>
            <h3>{contact.heading}</h3>
            <Paragraphs section={contact} links={[["Contact our team", "/contact"], ["Completed projects", "/projects"]]} />
          </div>
          <div className="interior-contact__actions">
            <Link to="/contact" className="interior-button">Request a Free Estimate <span aria-hidden="true">↗</span></Link>
            <a href="tel:+14155044968">Call (415) 504-4968</a>
          </div>
        </div>
      </section>

      <section className="interior-faq interior-wrap" aria-labelledby="san-rafael-faq-heading">
        <div className="interior-faq__heading"><h3 id="san-rafael-faq-heading">Frequently Asked Questions</h3></div>
        <div className="interior-faq__list">
          {content.faqs.map((faq) => (
            <details key={faq.question}>
              <summary><h4>{faq.question}</h4><b aria-hidden="true">+</b></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
