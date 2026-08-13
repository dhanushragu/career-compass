import "./Hero.css";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  FaArrowRight,
  FaCheckCircle,
  FaBriefcase,
  FaChartLine,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero section">
      <div className="container hero-container">
        {/* Left Side */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-badge">
            🚀 Career Guidance Platform
          </span>

          <h1>
            Build Your Future
            <br />
            With The Right
            <br />
            Career Direction
          </h1>

          <p>
            Explore careers, discover learning roadmaps,
            assess your strengths, and build your future
            with confidence.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary">
              Start Assessment
            </button>

            <button className="btn btn-secondary">
              Explore Careers <FaArrowRight />
            </button>
          </div>

          <div className="trust">
            <div>
              <FaCheckCircle />
              <span>10,000+ Students</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>50+ Career Paths</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>100% Free Assessment</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="dashboard-wrapper">

    <Tilt
        tiltMaxAngleX={6}
        tiltMaxAngleY={6}
        glareEnable={true}
        glareMaxOpacity={0.15}
        className="hero-dashboard"
    >
            <div className="dashboard-header">
              <h3>Career Recommendation</h3>

              <span className="status">
                92% Match
              </span>
            </div>

            <h2>Full Stack Developer</h2>

            <div className="progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: "92%" }}
                ></div>
              </div>
            </div>

            <div className="skills">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Node.js</span>
              <span>MySQL</span>
            </div>

            <div className="dashboard-info">
              <div>
                <FaBriefcase />
                <span>₹6–18 LPA</span>
              </div>

              <div>
                <FaChartLine />
                <span>High Demand</span>
              </div>
            </div>
              </Tilt>

</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;