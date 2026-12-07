import { useEffect, useLayoutEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { initSite } from "@/lib/site";

const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "DREP Software Solutions — Digitalize Your Business | Websites, Billing, Online Orders",
    description:
      "DREP Software Solutions helps businesses get online, get organized and grow. Websites, online stores, billing & marketing — done for you. Based in Karimnagar, serving clients worldwide.",
  },
  "/services": {
    title: "Services — Websites, Stores, Billing & Growth | DREP Software Solutions",
    description:
      "Websites, online stores, GST billing, Google presence, WhatsApp automation and ads — end-to-end digitalization for businesses in India and around the globe.",
  },
  "/work": {
    title: "Our Work — Websites We've Built | DREP Software Solutions",
    description:
      "Ten live builds for clinics, travel, property, SaaS and institutes. Explore the websites DREP Software Solutions has designed and shipped.",
  },
  "/pricing": {
    title: "Pricing — Launch, Growth & Scale | DREP Software Solutions",
    description:
      "Honest, fixed pricing for websites, online stores, billing and growth. Launch from ₹24,999, full digitalization from ₹49,999.",
  },
  "/faq": {
    title: "FAQ | DREP Software Solutions",
    description: "Answers to the questions business owners ask us about websites, timelines, billing, support and costs.",
  },
  "/contact": {
    title: "Contact DREP Software Solutions — Free Digitalization Roadmap",
    description:
      "Get a free Digitalization Roadmap within 24 hours. Talk to DREP Software Solutions about your website, store, billing and growth.",
  },
};

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? "active" : undefined);

export default function Layout() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const key = pathname.replace(/\/+$/, "") || "/";
    const meta = META[key] ?? {
      title: "Page not found — DREP Software Solutions",
      description: "The page you are looking for could not be found.",
    };
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);

    const nav = document.getElementById("mainNav");
    const btn = document.getElementById("menuBtn");
    nav?.classList.remove("open");
    btn?.setAttribute("aria-expanded", "false");
    btn?.setAttribute("aria-label", "Open menu");
  }, [pathname]);

  useEffect(() => {
    const cleanup = initSite();
    return cleanup;
  }, [pathname]);

  return (
    <>
      <header className="site-header" id="header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <img src="/brand/drep-mark.png" alt="" width={44} height={44} />
            </span>
            <span className="brand-col">
              <span className="brand-text">DREP</span>
              <span className="brand-tag">Digitalize your business</span>
            </span>
          </Link>

          <nav className="main-nav" id="mainNav" aria-label="Primary">
            <NavLink to="/services" className={navClass}>
              Services
            </NavLink>
            <NavLink to="/work" className={navClass}>
              Work
            </NavLink>
            <NavLink to="/pricing" className={navClass}>
              Pricing
            </NavLink>
            <NavLink to="/faq" className={navClass}>
              FAQ
            </NavLink>
            <NavLink to="/contact" className={navClass}>
              Contact
            </NavLink>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href="tel:+917075785537">
              +91 70757 85537
            </a>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Digitize my business
            </Link>
          </div>

          <button className="menu-btn" id="menuBtn" aria-label="Open menu" aria-controls="mainNav" aria-expanded="false">
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <Outlet />

      <footer>
        <div className="container foot-grid">
          <div className="foot-brand">
            <Link to="/" className="brand light">
              <span className="brand-mark">
                <img src="/brand/drep-mark.png" alt="" width={44} height={44} />
              </span>
              <span className="brand-col">
                <span className="brand-text">DREP</span>
              </span>
            </Link>
            <p>We digitalize businesses. Websites, billing, stores &amp; growth — done for you, anywhere in the world.</p>
            <p className="copy">© 2026 DREP Software Solutions PVT LTD • Karimnagar, India</p>
          </div>
          <div>
            <h2>Digitalize</h2>
            <Link to="/services">Website</Link>
            <Link to="/services">Store</Link>
            <Link to="/services">Billing</Link>
            <Link to="/services">Growth</Link>
          </div>
          <div>
            <h2>Company</h2>
            <Link to="/work">Work</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              sunil@drep.in
              <br />
              +91 70757 85537
            </p>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Digitize my business
            </Link>
          </div>
        </div>
      </footer>

      <a
        className="wa-float"
        href="https://wa.me/917075785537?text=Hi%20DREP%2C%20I%20want%20to%20digitalize%20my%20business."
        aria-label="Chat on WhatsApp"
      >
        ✆
      </a>
    </>
  );
}
