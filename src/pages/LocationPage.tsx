import { Link } from "react-router-dom";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";
import type { LocationData } from "@/data/locations";

export default function LocationPage({ data }: { data: LocationData }) {
  return (
    <main className="location-page">
      <section className="section location-hero">
        <div className="container">
          <div className="loc-grid">
            <div>
              <span className="eyebrow">Website makers · {data.city}</span>
              <h1>{data.h1}</h1>
              <p className="lead">{data.intro}</p>
              <div className="hero-cta">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Get free roadmap <span className="arrow">→</span>
                </Link>
                <Link to="/work" className="btn btn-ghost btn-lg">
                  See our work
                </Link>
              </div>
              <ul className="hero-ticks">
                <li>Based in Karimnagar</li>
                <li>Serving {data.city} &amp; beyond</li>
                <li>Live in 14 days</li>
              </ul>
            </div>

            <div className="loc-panel reveal">
              <span className="eyebrow light">Service area</span>
              <h2>{data.areasTitle}</h2>
              <p>
                We work with businesses across {data.city} and the wider {data.region} region — remotely and on-site
                by appointment.
              </p>
              <div className="loc-areas">
                {data.areas.map((area) => (
                  <span key={area}>{area}</span>
                ))}
              </div>
              <div className="loc-panel-foot">
                <span>
                  <b>14</b> day launch
                </span>
                <span>
                  <b>10</b> live builds
                </span>
                <span>
                  <b>24/7</b> enquiries
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">Why DREP</span>
            <h2>
              Why {data.city} businesses choose <span className="accent">DREP.</span>
            </h2>
            <p>One team for the website, the billing and the growth — with a fixed quote before we begin.</p>
          </div>

          <div className="loc-points">
            {data.points.map((point) => (
              <div className="loc-point reveal" key={point.title}>
                <span className="loc-marker" aria-hidden="true" />
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head split reveal">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>
                Website services in <span className="accent">{data.city}</span>
              </h2>
            </div>
            <Link to="/services" className="btn btn-ghost">
              All services <span className="arrow">→</span>
            </Link>
          </div>

          <div className="services-grid home-services">
            {SERVICES.slice(0, 3).map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container slim">
          <div className="sec-head center reveal">
            <span className="eyebrow">Questions</span>
            <h2>{data.city} questions, answered.</h2>
          </div>

          <div className="faq-list">
            {data.faqs.map((faq, i) => (
              <div className={`faq-item${i === 0 ? " open" : ""}`} key={faq.q}>
                <button type="button" aria-expanded={i === 0}>
                  {faq.q}
                  <span className="plus">+</span>
                </button>
                <div className="faq-a">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home-cta reveal">
            <span className="eyebrow">Free to start</span>
            <h2>
              Ready to go digital in <span className="accent">{data.city}?</span>
            </h2>
            <p>Get your free Digitalization Roadmap within 24 hours.</p>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get free roadmap <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
