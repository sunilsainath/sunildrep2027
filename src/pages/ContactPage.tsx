import { useSearchParams } from "react-router-dom";

export default function ContactPage() {
  const [params] = useSearchParams();
  const sent = params.get("sent") === "1";

  return (
    <main className="contact-page">
      <section className="contact">
        <div className="container">
          {sent && (
            <div className="sent-banner" role="status">
              ✓ Request sent — we'll get back to you within 4 working hours.
            </div>
          )}

          <div className="contact-panel reveal">
            <div className="contact-copy">
              <span className="eyebrow light">
                Free to start
              </span>
              <h1>
                Ready to go <span className="accent-light">digital?</span>
              </h1>
              <p className="contact-lead">
                Get your free Digitalization Roadmap (worth ₹9,999) within 24 hours. No pressure, no jargon — just a
                clear plan for your business.
              </p>

              <div className="contact-cards">
                <a href="tel:+917075785537" className="c-card">
                  <span className="c-ico">☎</span>
                  <span>
                    <b>+91 70757 85537</b>
                    <small>+91 72079 93867 • Call / WhatsApp</small>
                  </span>
                </a>
                <a href="mailto:sunil@drep.in" className="c-card">
                  <span className="c-ico">✉</span>
                  <span>
                    <b>sunil@drep.in</b>
                    <small>Email us directly</small>
                  </span>
                </a>
              </div>

              <p className="meta">
                📍 Karimnagar, Telangana — serving clients worldwide
                <br />
                🕘 24/7 · 365 days
              </p>
            </div>

            <form
              className="lead-card"
              id="leadForm"
              action="https://formsubmit.co/sunil@drep.in"
              method="POST"
            >
              <input type="hidden" name="_subject" value="New Digitalization Roadmap request — DREP website" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://www.drep.in/contact/?sent=1" />
              <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

              <h2>Get my free roadmap</h2>
              <p className="form-sub">Takes 40 seconds. Reply within 4 working hours.</p>

              <label>
                Your name*
                <input required name="name" placeholder="e.g. Rakesh Nagam" autoComplete="name" />
              </label>
              <label>
                Phone / WhatsApp*
                <input
                  required
                  name="phone"
                  type="tel"
                  pattern="[0-9+ ]{10,15}"
                  placeholder="+91 ..."
                  autoComplete="tel"
                />
              </label>
              <label>
                Type of business*
                <select required name="type" defaultValue="">
                  <option value="">Select...</option>
                  <option>Shop / Retail</option>
                  <option>Restaurant / Cafe</option>
                  <option>Clinic / Salon</option>
                  <option>Boutique / Fashion</option>
                  <option>Manufacturing</option>
                  <option>Other</option>
                </select>
              </label>

              <button className="btn btn-primary full" type="submit">
                Digitize my business <span className="arrow">→</span>
              </button>
              <p className="form-note">We'll never share your number. Ever.</p>
              <p className="form-alt">
                Form not working?{" "}
                <a href="mailto:sunil@drep.in">Email us</a> or{" "}
                <a
                  href="https://wa.me/917075785537?text=Hi%20DREP%2C%20I%20want%20to%20digitalize%20my%20business."
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  WhatsApp
                </a>
                .
              </p>
              <div className="success" id="formSuccess" style={sent ? { display: "block" } : undefined}>
                ✓ Done! We'll email you within 4 working hours.
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
