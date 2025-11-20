import "./contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="overlay"></div>
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>
            Have questions or need assistance? Reach out — Quality Hands Dental Lab is here to help.
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info">
        <h2>Get in Touch</h2>
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Phone</h3>
            <p><a href="tel:3364837488">(336) 995-8703</a></p>
          </div>
          <div className="contact-card">
            <h3>Email</h3>
            <p><a href="mailto:qualityhands@gmail.com">qualityhands@gmail.com</a></p>
          </div>
          <div className="contact-card">
            <h3>Instagram</h3>
            <p><a href="https://www.instagram.com/qualityhands" target="_blank">@qualityhands</a></p>
          </div>
         
        </div>
      </section>

      {/* Contact Form Section */}
     <section className="contact-form">
  <h2>Send a Message</h2>
  <form
    action="mailto:qualityhands@gmail.com"
    method="POST"
    encType="text/plain"
  >
    <input type="text" name="name" placeholder="Your Name" required />
    <input type="email" name="email" placeholder="Your Email" required />
    <textarea name="message" placeholder="Your Message" required></textarea>
    <button className="btncontact" type="submit">
      Send Message
    </button>
  </form>
</section>
    </div>
  );
}
