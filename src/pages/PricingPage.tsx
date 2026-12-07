import { Link } from "react-router-dom";

export default function PricingPage() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              Honest pricing
            </span>
            <h1>
              Start small. <span className="accent">Scale when you earn.</span>
            </h1>
            <h2 className="sr-only">Plans</h2>
            <p>One-time build. Clear deliverables. No hidden lock-ins.</p>
          </div>

          <div className="pricing-start reveal">
            <span className="dot" /> Plans start from <b>₹24,999</b> · fixed quote before we begin
          </div>

          <div className="price-grid">
            <div className="price-card reveal">
              <h3>Launch</h3>
              <p className="p-sub">Get online fast</p>
              <span className="p-from">Starting from</span>
              <div className="p-price">₹24,999</div>
              <ul>
                <li>5-page business website</li>
                <li>Google Business setup</li>
                <li>WhatsApp chat + catalogue</li>
                <li>Staff training</li>
                <li>1 month support</li>
              </ul>
              <Link to="/contact" className="btn btn-ghost full">
                Start with Launch
              </Link>
            </div>

            <div className="price-card featured reveal">
              <div className="flag">Most popular</div>
              <h3>Growth</h3>
              <p className="p-sub">Website + billing + automation</p>
              <span className="p-from">Starting from</span>
              <div className="p-price">₹49,999</div>
              <ul>
                <li>Everything in Launch</li>
                <li>Online store / ordering</li>
                <li>GST billing + stock + CRM</li>
                <li>WhatsApp automation</li>
                <li>Review + ad setup, 3 mo. support</li>
              </ul>
              <Link to="/contact" className="btn btn-primary full">
                Digitize my business <span className="arrow">→</span>
              </Link>
            </div>

            <div className="price-card reveal">
              <h3>Scale</h3>
              <p className="p-sub">Chains &amp; manufacturers</p>
              <div className="p-price">Custom</div>
              <ul>
                <li>Multi-branch dashboard</li>
                <li>Custom CRM / ERP links</li>
                <li>Ads management</li>
                <li>Dedicated manager</li>
              </ul>
              <Link to="/contact" className="btn btn-ghost full">
                Book audit call
              </Link>
            </div>
          </div>

          <p className="note reveal">EMI available &nbsp;•&nbsp; No hidden lock-ins &nbsp;•&nbsp; Support in plain English</p>
        </div>
      </section>
    </main>
  );
}
