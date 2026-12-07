import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";

export default function ServicesPage() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">
              What we do
            </span>
            <h1>
              Everything to make your business <span className="accent">digital.</span>
            </h1>
            <h2 className="sr-only">Our services</h2>
            <p>End-to-end digitalization — pick one service or let us handle the full setup.</p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} wide={i === SERVICES.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="sec-head center reveal">
            <span className="eyebrow">
              How it works
            </span>
            <h2>
              Digital in <span className="accent">4 steps.</span>
            </h2>
            <p>No jargon, no surprises. A fixed plan you can see before we start.</p>
          </div>

          <div className="steps">
            <div className="step reveal">
              <span className="n">01</span>
              <h3>Free Audit Call</h3>
              <p>30 minutes. We study your business and map what digital will earn you.</p>
            </div>
            <div className="step reveal">
              <span className="n">02</span>
              <h3>Fixed Blueprint</h3>
              <p>One-page plan + fixed quote. No jargon, no hidden costs.</p>
            </div>
            <div className="step reveal">
              <span className="n">03</span>
              <h3>We Build, You Relax</h3>
              <p>Send photos on WhatsApp. We build, set up billing &amp; train your staff.</p>
            </div>
            <div className="step highlight reveal">
              <span className="n">04</span>
              <h3>Go Live &amp; Grow</h3>
              <p>Launch + Google listing + first campaign. Orders on your phone.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
