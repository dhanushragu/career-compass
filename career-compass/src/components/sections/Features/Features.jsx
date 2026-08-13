import "./Features.css";
import {
  FaCompass,
  FaBookOpen,
  FaChartLine,
  FaLaptopCode,
} from "react-icons/fa";

const Features = () => {
  const features = [
    {
      icon: <FaCompass />,
      title: "Career Assessment",
      description:
        "Answer simple questions and receive career recommendations based on your interests and skills.",
    },
    {
      icon: <FaBookOpen />,
      title: "Learning Roadmaps",
      description:
        "Follow structured learning paths with skills, tools, certifications, and project ideas.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Career Explorer",
      description:
        "Explore detailed information about various IT careers, required skills, salaries, and future scope.",
    },
    {
      icon: <FaChartLine />,
      title: "Progress Tracking",
      description:
        "Track your learning journey and stay motivated with clear milestones.",
    },
  ];

  return (
    <section className="features section">

      <div className="container">

        <h2 className="section-title">
          Why Choose CareerCompass?
        </h2>

        <p className="section-subtitle">
          Everything you need to plan your technology career in one place.
        </p>

        <div className="features-grid">

          {features.map((feature, index) => (
            <div className="feature-card card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Features;