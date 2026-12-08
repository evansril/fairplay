import Image from "next/image";
import Link from "next/link";

type HeroSectionProps = {
  image: string;
};

export default function HeroSection({ image }: HeroSectionProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero-image"
        src={image}
        alt="Event hall set with round tables, projection screens and a wooden ceiling"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-inner container">
        <h1 id="hero-title">We organise the events where Ghana, Africa and the world celebrate.</h1>
        <p className="hero-text">
          Corporate events, conferences, award ceremonies and sports, planned and run by one team
          from the first meeting to the last guest home.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/contact">Request a proposal</Link>
          <Link className="button button-on-dark" href="/events">See past events</Link>
        </div>
      </div>
    </section>
  );
}
