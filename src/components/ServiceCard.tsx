import { Link } from "react-router-dom";
import type { ServiceItem } from "@/data/services";

export default function ServiceCard({
  service,
  index,
  wide = false,
}: {
  service: ServiceItem;
  index: number;
  wide?: boolean;
}) {
  return (
    <div className={`s-card reveal${wide ? " wide" : ""}`}>
      <span className="s-num">{String(index + 1).padStart(2, "0")}</span>
      <div className={`s-ico${service.tone === "red" ? " red" : ""}`}>{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <Link to="/contact" className="s-link">
        {service.label} <span>→</span>
      </Link>
    </div>
  );
}
