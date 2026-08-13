import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (

    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          <div className="footer-about">

            <h2 className="footer-logo">

              Career<span>Compass</span>

            </h2>

            <p>

              CareerCompass is a modern career guidance platform that helps
              students discover suitable career paths, learning roadmaps,
              skill development resources and professional guidance.

            </p>

          </div>

          <div>

            <h3>Quick Links</h3>

            <ul>

              <li>Home</li>
              <li>About</li>
              <li>Careers</li>
              <li>Assessment</li>
              <li>Contact</li>

            </ul>

          </div>

          <div>

            <h3>Career Paths</h3>

            <ul>

              <li>Full Stack Developer</li>
              <li>Data Analyst</li>
              <li>UI / UX Designer</li>
              <li>Cloud Engineer</li>
              <li>AI Engineer</li>

            </ul>

          </div>

          <div>

            <h3>Contact</h3>

            <div className="footer-contact">

              <div>

                <FaEnvelope />

                <span>support@careercompass.com</span>

              </div>

            </div>

            <div className="footer-social">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>

            © 2026 CareerCompass. All Rights Reserved.

          </p>

        </div>

        <button
          className="scroll-top"
          onClick={scrollTop}
        >

          <FaArrowUp />

        </button>

      </div>

    </footer>

  );

};

export default Footer;