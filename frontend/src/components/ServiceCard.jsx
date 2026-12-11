
import { ArrowUpRight } from "lucide-react";

function ServiceCard({ service }) {
  return (
    <a href="#workers" className="service-card">
      <div className="service-icon" style={{ background: service.color }}>
        <service.icon size={29} strokeWidth={1.8} />
      </div>

      <div className="service-card-content">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>

      <span className="service-arrow">
        <ArrowUpRight size={19} />
      </span>
    </a>
  );
}

export default ServiceCard;
