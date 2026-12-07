import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((pass) => (
            <span key={pass} style={{ display: "contents" }}>
              <span>Websites</span>
              <em>✦</em>
              <span>Billing</span>
              <em>✦</em>
              <span>Online stores</span>
              <em>✦</em>
              <span>Google</span>
              <em>✦</em>
              <span>WhatsApp</span>
              <em>✦</em>
              <span>Ads</span>
              <em>✦</em>
              <span>CRM</span>
              <em>✦</em>
              <span>SEO</span>
              <em>✦</em>
            </span>
          ))}
        </div>
      </div>

      <section className="section home-section">
        <div className="container">
          <div className="sec-head split reveal">
            <div>
              <span className="eyebrow">
                What we do
              </span>
              <h2>
                Everything to make your business <span className="accent">digital.</span>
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

          <div className="home-callouts">
            <Link to="/work" className="home-callout reveal">
              <span className="eyebrow">
                Selected work
              </span>
              <h3>Ten live builds, hanging on the rail.</h3>
              <p>Clinics, travel, property, SaaS and institutes — see the sites we designed and shipped.</p>
              <span className="home-callout-link">
                Explore the wall <span className="arrow">→</span>
              </span>
            </Link>

            <Link to="/pricing" className="home-callout reveal">
              <span className="eyebrow">
                Honest pricing
              </span>
              <h3>Start small. Scale when you earn.</h3>
              <p>Fixed, one-time builds from ₹24,999 — no hidden lock-ins, no jargon.</p>
              <span className="home-callout-link">
                See pricing <span className="arrow">→</span>
              </span>
            </Link>
          </div>

          <div className="home-locations">
            <div className="sec-head split reveal">
              <div>
                <span className="eyebrow">Serving Telangana</span>
                <h2>
                  Website makers in <span className="accent">Hyderabad &amp; Karimnagar.</span>
                </h2>
              </div>
              <div>
                <p>
                  Based in Karimnagar, working with businesses across Hyderabad, Telangana and around the globe.
                </p>
              </div>
            </div>

            <div className="home-location-links">
              <Link to="/website-design-hyderabad" className="home-location-link reveal">
                Best website makers in Hyderabad
                <span>
                  Hyderabad <span className="arrow">→</span>
                </span>
              </Link>
              <Link to="/website-design-karimnagar" className="home-location-link reveal">
                Best website makers in Karimnagar
                <span>
                  Karimnagar <span className="arrow">→</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="home-cta reveal">
            <span className="eyebrow">
              Free to start
            </span>
            <h2>
              Ready to go <span className="accent">digital?</span>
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
