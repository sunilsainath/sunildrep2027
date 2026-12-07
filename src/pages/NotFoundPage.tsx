import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main>
      <section className="section not-found">
        <div className="container slim">
          <span className="eyebrow">404</span>
          <h1>
            This page went <span className="accent">missing.</span>
          </h1>
          <p>The address may have changed — or the page never existed. Let’s get you back on track.</p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              Back home <span className="arrow">→</span>
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
