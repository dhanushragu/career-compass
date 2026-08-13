import "./About.css";
import { motion } from "framer-motion";
import {
  FaBullseye,
  FaEye,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

const About = () => {
  return (
    <main className="about-page section">

      <div className="container">

        <motion.div
          className="about-hero"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <span className="page-badge">
            About CareerCompass
          </span>

          <h1>
            Guiding Students Towards
            <br />
            Successful Careers
          </h1>

          <p>
            CareerCompass is a modern career guidance platform that
            helps students discover suitable career paths through
            structured assessments, learning roadmaps, career
            comparisons and professional guidance.
          </p>

        </motion.div>

        <div className="about-grid">

          <motion.div
            className="about-card"
            whileHover={{ y: -8 }}
          >

            <FaBullseye className="about-icon" />

            <h2>Our Mission</h2>

            <p>
              Empower every student with accurate career guidance
              and practical learning roadmaps.
            </p>

          </motion.div>

          <motion.div
            className="about-card"
            whileHover={{ y: -8 }}
          >

            <FaEye className="about-icon" />

            <h2>Our Vision</h2>

            <p>
              Become the most trusted career guidance platform
              for students across India.
            </p>

          </motion.div>

          <motion.div
            className="about-card"
            whileHover={{ y: -8 }}
          >

            <FaLightbulb className="about-icon" />

            <h2>Innovation</h2>

            <p>
              Provide interactive assessments,
              learning plans and career insights
              using modern web technologies.
            </p>

          </motion.div>

          <motion.div
            className="about-card"
            whileHover={{ y: -8 }}
          >

            <FaUsers className="about-icon" />

            <h2>Community</h2>

            <p>
              Build a supportive environment
              where students confidently explore
              their future careers.
            </p>

          </motion.div>

        </div>

      </div>

    </main>
  );
};

export default About;