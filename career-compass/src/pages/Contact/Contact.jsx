import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <main className="section contact-page">
      <div className="container">

        <div className="contact-header">
          <span className="page-badge">
            Contact Us
          </span>

          <h1 className="section-title">
            Get in Touch
          </h1>

          <p>
            Have questions about CareerCompass? We are here to help you.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="contact-info-card">
              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <h3>Email</h3>
                <p>support@careercompass.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <FaPhone />
              </div>

              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3>Location</h3>
                <p>Tamil Nadu, India</p>
              </div>
            </div>

          </div>

          <div className="contact-form-card">

            <h2>Send Us a Message</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your message has been submitted.");
              }}
            >

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="contact-submit-btn"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </main>
  );
};

export default Contact;