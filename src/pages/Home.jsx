import "./Home.css";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 } // triggers when 20% visible
    );

    sections.forEach((section) => {
      observer.observe(section);
    });
  }, []);
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero2">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>Quality Hands Dental Lab</h1>
          <p>“Precision. Care. Quality.”</p>
          <p>
            “Precision. Care. Quality.”

At Quality Hands Dental Lab, we partner with dentists to deliver reliable restorations and dental solutions that bring confidence to every smile.

Send a Case
          </p>
          <button className="navbutton2"><Link to='/sendcase'>send a case</Link></button>
        </div>
      </section>


      {/* Who We Are Section */}
      <section className="section section-light2">
      <div className="hero-content">  
      <h1>Who We Are</h1>
        <p>
          We are a family-owned dental lab, blending military-trained skill and
          hands-on experience to deliver dependable, high-quality dental
          products.
        </p>
        </div>
      
      </section>


      {/* Backstory Section */}
      <section className="section section-dark2">
        <div className="hero-content">

        <h1>Our Backstory</h1>
        <p>
          Quality Hands Dental Lab began with a father who learned his craft in
          the military and a son who carried that knowledge forward. Together,
          we built a business rooted in discipline, precision, and dedication to
          helping dentists provide the best care possible.
        </p>
        </div>
      </section>
    </div>
  );
}


