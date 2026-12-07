import { lazy, Suspense, type CSSProperties } from "react";
import { Link } from "react-router-dom";

const GlobeScene = lazy(() =>
  import("@/components/ui/orbit-delivery-hero").then((m) => ({ default: m.GlobeScene })),
);

const faceColors = ["#FFF0DC", "#EBD2BF", "#DDB0A4", "#C98E83"];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-left">
          <div className="badge reveal">
            <span className="pulse" /> Trusted by 240+ businesses
          </div>

          <h1 className="hero-title">
            Take your business
            <br />
            from <span className="strike">chaos</span> to
            <br />
            <span className="accent">digital-first.</span>
          </h1>

          <p className="lead">
            We build your website, set up billing &amp; stock, put you on Google, and bring repeat orders on
            WhatsApp — for businesses here and around the globe. You run the business; we handle the tech.
          </p>

          <div className="hero-cta">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get free roadmap <span className="arrow">→</span>
            </Link>
            <Link to="/work" className="btn btn-ghost btn-lg">
              See our work
            </Link>
          </div>

          <ul className="hero-ticks">
            <li>Live in 14 days</li>
            <li>No tech knowledge needed</li>
            <li>Support in plain English</li>
          </ul>

          <div className="hero-proof">
            <div className="faces">
              {["S", "M", "P", "A"].map((letter, i) => (
                <i key={letter} style={{ "--c": faceColors[i] } as CSSProperties}>
                  {letter}
                </i>
              ))}
              <span>240+</span>
            </div>
            <div className="hero-proof-copy">
              <div className="stars">
                ★★★★★ <b>4.9/5</b>
              </div>
              <span>from shop owners, clinics &amp; restaurants</span>
            </div>
          </div>
        </div>

        <div className="hero-globe reveal">
          <div className="globe-glow" aria-hidden="true" />
          <div className="globe-shell">
            <Suspense fallback={<div className="globe-fallback" aria-hidden="true" />}>
              <GlobeScene />
            </Suspense>
          </div>
          <p className="globe-note">
            <span className="dot" /> Karimnagar HQ · serving worldwide
          </p>
        </div>
      </div>
    </section>
  );
}
