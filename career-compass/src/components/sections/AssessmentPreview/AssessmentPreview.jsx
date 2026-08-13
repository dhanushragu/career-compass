import "./AssessmentPreview.css";
import {
  FaClipboardList,
  FaBrain,
  FaBullseye,
  FaRoad,
} from "react-icons/fa";
import { motion } from "framer-motion";

const steps = [
  {
    icon: <FaClipboardList />,
    title: "Answer Questions",
    description: "Complete a short assessment based on your interests, strengths, and preferences.",
  },
  {
    icon: <FaBrain />,
    title: "Rule-Based Analysis",
    description: "Our recommendation engine evaluates your responses using predefined career rules.",
  },
  {
    icon: <FaBullseye />,
    title: "Career Match",
    description: "Receive the careers that best match your profile with compatibility scores.",
  },
  {
    icon: <FaRoad />,
    title: "Learning Roadmap",
    description: "Follow a structured learning path to reach your chosen career.",
  },
];

const AssessmentPreview = () => {
  return (
    <section className="assessment-preview section">

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            How Career Recommendation Works
          </h2>

          <p className="section-subtitle">
            Our rule-based recommendation engine analyzes your responses and
            suggests the most suitable career path with a personalized roadmap.
          </p>

        </motion.div>

        <div className="assessment-grid">

          {steps.map((step, index) => (

            <motion.div
              key={index}
              className="assessment-card card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
              viewport={{ once: true }}
            >

              <div className="step-number">
                {index + 1}
              </div>

              <div className="assessment-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </motion.div>

          ))}

        </div>

        <div className="assessment-btn">

          <button className="btn btn-primary">
            Start Career Assessment
          </button>

        </div>

      </div>
    </section>
  );
};

export default AssessmentPreview;