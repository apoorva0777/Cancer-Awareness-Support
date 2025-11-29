// src/App.jsx
import { useState, useEffect, useRef } from "react";
import QuoteBox from "./QuoteBox";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const ctaRef = useRef(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    // add brief pulse after mount and remove after it finishes
    el.classList.add("animate-pulse");
    const t = setTimeout(() => {
      el.classList.remove("animate-pulse");
    }, 3800);
    return () => clearTimeout(t);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <div className="App">
      {/* Hero Section */}
      <header className="hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1>Together Against Cancer</h1>
            <p>
              You are not alone. We provide support, spread awareness,
              and walk with hope toward a cancer-free tomorrow.
            </p>
            <a href="#contact" ref={ctaRef} className="cta-button">
              Get Support
            </a>
          </div>

          <QuoteBox refreshInterval={20000} />
        </div>
      </header>

      <main className="main">
        <section className="intro">
          <h2>Every Story Matters</h2>
          <p>
           
          <QuoteBox refreshInterval={20000} />
          </p>
        </section>
        

        <section id="contact" className="contact-section">
          <h2>We're Here to Listen</h2>
          <p>Reach out for support, resources, or just to share your story.</p>

          {submitted && (
            <div className="success-message">
              Thank you, {formData.name}! Your message has been received. 
              We'll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="How can we help you today?"
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              Send Message
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Cancer Awareness & Support • With Hope and Strength</p>
      </footer>
    </div>
  );
}

export default App;