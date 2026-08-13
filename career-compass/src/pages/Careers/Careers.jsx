import { Link } from "react-router-dom";
import "./Careers.css";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaDatabase,
  FaChartBar,
  FaCloud,
  FaRobot,
  FaPalette,
} from "react-icons/fa";

const careers = [
  {
    title: "Full Stack Developer",
    icon: <FaLaptopCode />,
    description:
      "Build complete web applications using frontend and backend technologies.",
    salary: "₹6–18 LPA",
    demand: "Very High",
  },
  {
    title: "Data Analyst",
    icon: <FaChartBar />,
    description:
      "Analyze business data and create reports for decision making.",
    salary: "₹5–15 LPA",
    demand: "High",
  },
  {
    title: "Database Developer",
    icon: <FaDatabase />,
    description:
      "Design, manage and optimize databases for modern applications.",
    salary: "₹5–12 LPA",
    demand: "High",
  },
  {
    title: "Cloud Engineer",
    icon: <FaCloud />,
    description:
      "Deploy and maintain scalable cloud infrastructure.",
    salary: "₹8–20 LPA",
    demand: "Very High",
  },
  {
    title: "AI Engineer",
    icon: <FaRobot />,
    description:
      "Develop intelligent systems using machine learning and AI.",
    salary: "₹10–25 LPA",
    demand: "Very High",
  },
  {
    title: "UI / UX Designer",
    icon: <FaPalette />,
    description:
      "Design beautiful and user-friendly digital experiences.",
    salary: "₹5–14 LPA",
    demand: "High",
  },
];

const Careers = () => {
  return (
    <main className="careers-page section">

      <div className="container">

        <div className="page-header">

          <span className="page-badge">
            Career Library
          </span>

          <h1>
            Explore Career Opportunities
          </h1>

          <p>
            Browse different career paths, understand their demand,
            salary range and required skills before taking the assessment.
          </p>

        </div>

        <div className="career-grid">

          {careers.map((career, index) => (

            <motion.div
              key={index}
              className="career-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >

              <div className="career-icon">
                {career.icon}
              </div>

              <h2>
                {career.title}
              </h2>

              <p>
                {career.description}
              </p>

              <div className="career-info">

                <span>
                  💰 {career.salary}
                </span>

                <span>
                  📈 {career.demand}
                </span>

              </div>

              <Link
                to={`/careers/details?career=${encodeURIComponent(
                  career.title
                )}`}
                className="btn btn-primary"
              >
                View Details
              </Link>

            </motion.div>

          ))}

        </div>

      </div>

    </main>
  );
};

export default Careers;