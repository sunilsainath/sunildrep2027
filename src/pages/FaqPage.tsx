import { Link } from "react-router-dom";

export default function FaqPage() {
  return (
    <main>
      <section className="section faq-section">
        <div className="container slim">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              Questions
            </span>
            <h1>Everything owners ask us.</h1>
            <p>If your question is not here, send it over — we answer in plain English.</p>
          </div>

          <div className="faq-list">
            <div className="faq-item open">
              <button type="button" aria-expanded="true">
                I'm not tech-savvy. Can I still do this?<span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Yes — if you can use WhatsApp, you can run this. We do everything and train you on a video call.</p>
              </div>
            </div>
            <div className="faq-item">
              <button type="button" aria-expanded="false">
                How long does it take?<span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>10–14 days for Launch, 18–21 days for full Growth setup with billing + store.</p>
              </div>
            </div>
            <div className="faq-item">
              <button type="button" aria-expanded="false">
                What does it cost monthly after?<span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Only hosting (~₹300/mo) + WhatsApp usage. Optional care plan ₹2,999/mo. No lock-in.</p>
              </div>
            </div>
            <div className="faq-item">
              <button type="button" aria-expanded="false">
                Do you support after launch?<span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Yes — phone + WhatsApp support in plain English, plus festive campaigns and ads help.</p>
              </div>
            </div>
          </div>

          <div className="faq-cta reveal">
            <p>Still have a question?</p>
            <Link to="/contact" className="btn btn-primary">
              Talk to us <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
