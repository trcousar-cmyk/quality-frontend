import "./pricing.css";
import { work } from "../assets/assets";

export default function Pricing() {
  return (
    <div className="pricing">
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="pricing-hero-content">
          <h1>Pricing</h1>
          <p>Transparent and Competitive Dental Lab Pricing. Please visit the 'Send A Case" page for additional pricing information. </p>
        </div>
      </section>

      {/* Pricing Items */}
      <div className="pricing-grid">
        {work.slice(0, 14).map((item, index) => (
          <div className="pricing-card" key={index}>
            <div className="image-container">
              <img src={item.image} alt={item.title} />
              <div className="overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
            <div className="pricing-details">
              <h3>{item.title2}</h3>
              <p className="description">{item.description}</p>
              <p className="price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
