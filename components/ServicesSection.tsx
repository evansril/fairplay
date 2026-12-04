import Image from "next/image";
import { ArrowRight, CalendarDays } from "lucide-react";

type Service = {
  title: string;
  description: string;
  image: string;
  icon: typeof CalendarDays;
};

type ServicesSectionProps = {
  services: Service[];
};

export default function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section id="services" className="section-wrap services-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span />OUR CORE SERVICES</p>
          <h2>What We Do</h2>
        </div>
      </div>
      <div className="service-grid">
        {services.map(({ title, description, image, icon: Icon }) => (
          <article className="service-card" key={title}>
            <Image src={image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
            <div className="card-shade" />
            <div className="service-card-content">
              <span className="icon-box"><Icon /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="round-arrow"><ArrowRight size={20} /></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
