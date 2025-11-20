import "./about.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero2">
        <div className="overlay"></div>
        <div className="about-hero-content">
          <h1>About Quality Hands Dental Lab</h1>
          <p>
            Family-built. Military-trained. Passion-driven.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="story-content">
          <h2>Our Story</h2>
          <p>
            Quality Hands Dental Lab was founded on a simple belief —
            **precision and compassion belong together.**
            What started as a father passing his military-honed craftsmanship
            to his son has grown into a trusted, family-owned dental laboratory
            serving clinics across North Carolina and beyond.
          </p>
          <p>
            Every restoration we craft is made with the same dedication,
            integrity, and attention to detail that built our name.
            From custom night guards to complex fixed prosthetics,
            we combine hands-on artistry with modern digital techniques
            to deliver excellence with every smile.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          To empower dental professionals with reliable, aesthetic,
          and high-quality restorations — crafted by real people who care.
        </p>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>Precision</h3>
            <p>We treat every restoration as a work of art — measured, refined, and perfected.</p>
          </div>
          <div className="value-card">
            <h3>Integrity</h3>
            <p>Our word and our work mean everything. Transparency builds trust.</p>
          </div>
          <div className="value-card">
            <h3>Innovation</h3>
            <p>We combine classic craftsmanship with today’s digital technologies for next-level results.</p>
          </div>
          <div className="value-card">
            <h3>Family</h3>
            <p>We treat every dentist and patient like family — because that’s how we started.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Experience the Quality Hands Difference</h2>
        <p>
          Partner with a lab that values your trust and shares your dedication
          to patient care.
        </p>
        <a href="/sendcase" className="about-button">
          Send a Case
        </a>
      </section>
    </div>
  );
}
