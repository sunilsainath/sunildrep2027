import { Link } from "react-router-dom";
import PictureRailGallery from "@/components/ui/picture-rail-gallery";
import { PORTFOLIO } from "@/data/portfolio";

export default function WorkPage() {
  return (
    <main className="work-page">
      <section className="work-section">
        <div className="container">
          <div className="sec-head split reveal">
            <div>
              <span className="eyebrow">
                Selected work
              </span>
              <h1>
                Websites we've built, <span className="accent">hanging on the rail.</span>
              </h1>
              <p>
                Ten live builds for clinics, travel, property, SaaS and institutes. Brush along the rail, slide a
                frame, or lift one to read the case notes — and visit the live site.
              </p>
            </div>
            <Link to="/contact" className="btn btn-ghost">
              Add your site to the wall <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="work-gallery reveal">
          <PictureRailGallery
            items={PORTFOLIO}
            caption="Brush along the rail to light a build, drag a frame, or click one to lift it and open the case notes and live site."
            autoplay
            labels={{ front: "Preview", back: "Details", close: "Close", open: "Lift to view" }}
            style={{ background: "transparent" }}
            action={
              <Link to="/contact" className="btn btn-primary btn-sm">
                Start your build <span className="arrow">→</span>
              </Link>
            }
          />
        </div>
      </section>
    </main>
  );
}
