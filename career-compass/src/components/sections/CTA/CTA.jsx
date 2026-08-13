import "./CTA.css";
import { motion } from "framer-motion";
import { FaArrowRight, FaUserGraduate } from "react-icons/fa";

const CTA = () => {
  return (
    <section className="cta section">

      <div className="container">

        <motion.div
          className="cta-card"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <div className="cta-content">

            <div className="cta-icon">

              <FaUserGraduate />

            </div>

            <h2>
              Start Your Career Journey Today
            </h2>

            <p>
              Discover your strengths, explore career opportunities,
              follow personalized learning roadmaps, and build a
              successful future with CareerCompass.
            </p>

            <div className="cta-buttons">

              <button className="btn btn-primary">

                Start Assessment

                <FaArrowRight />

              </button>

              <button className="btn btn-secondary">

                Explore Careers

              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;