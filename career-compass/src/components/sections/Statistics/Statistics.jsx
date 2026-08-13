import "./Statistics.css";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaLaptopCode,
  FaGraduationCap,
  FaAward,
} from "react-icons/fa";

const statistics = [
  {
    icon: <FaUsers />,
    value: 10000,
    suffix: "+",
    title: "Students Guided",
  },
  {
    icon: <FaLaptopCode />,
    value: 50,
    suffix: "+",
    title: "Career Paths",
  },
  {
    icon: <FaGraduationCap />,
    value: 120,
    suffix: "+",
    title: "Learning Resources",
  },
  {
    icon: <FaAward />,
    value: 95,
    suffix: "%",
    title: "Recommendation Accuracy",
  },
];

const Statistics = () => {
  return (
    <section className="statistics section">

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            Trusted by Thousands of Learners
          </h2>

          <p className="section-subtitle">
            CareerCompass helps students discover the right career
            through structured assessments and learning roadmaps.
          </p>

        </motion.div>

        <div className="statistics-grid">

          {statistics.map((item, index) => (

            <motion.div
              key={index}
              className="stat-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
              viewport={{ once: true }}
            >

              <div className="stat-icon">

                {item.icon}

              </div>

              <h2>

  {item.value}

  {item.suffix}

</h2>

              <p>

                {item.title}

              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Statistics;