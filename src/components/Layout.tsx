import { useEffect, useLayoutEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { LOCATIONS } from "@/data/locations";
import { initSite } from "@/lib/site";

const BASE_URL = "https://www.drep.in";

const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Best Website Makers in Hyderabad & Karimnagar | DREP Software Solutions",
    description:
      "DREP Software Solutions builds websites, online stores, GST billing and Google growth for businesses in Hyderabad and Karimnagar. Plans from ₹24,999, live in 14 days.",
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

for (const location of Object.values(LOCATIONS)) {
  META[`/${location.slug}`] = {
    title: location.metaTitle,
    description: location.metaDescription,
  };
}

const navClass = ({ isActive }: { isActive: boolean }) => (isActive ? "active" : undefined);

export default function Layout() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const key = pathname.replace(/\/+$/, "") || "/";
    const known = Boolean(META[key]);
    const meta = META[key] ?? {
      title: "Page not found — DREP Software Solutions",
      description: "The page you are looking for could not be found.",
    };
    const canonical = BASE_URL + (key === "/" ? "/" : `${key}/`);
    const set = (selector: string, attr: string, value: string) => {
      document.querySelector(selector)?.setAttribute(attr, value);
    };

    document.title = meta.title;
    set('meta[name="description"]', "content", meta.description);
    set('link[rel="canonical"]', "href", canonical);
    set('meta[property="og:title"]', "content", meta.title);
    set('meta[property="og:description"]', "content", meta.description);
    set('meta[property="og:url"]', "content", canonical);
    set('meta[name="twitter:title"]', "content", meta.title);
    set('meta[name="twitter:description"]', "content", meta.description);
    set('meta[name="robots"]', "content", known ? "index,follow" : "noindex,follow");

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
            <Link to="/website-design-hyderabad">Hyderabad</Link>
            <Link to="/website-design-karimnagar">Karimnagar</Link>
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
