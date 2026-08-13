import "./Resources.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";

const resources = [
  {
    icon: <FaHtml5 />,
    title: "HTML5",
    level: "Beginner",
    duration: "1 Week",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS3",
    level: "Beginner",
    duration: "2 Weeks",
  },
  {
    icon: <FaJs />,
    title: "JavaScript",
    level: "Intermediate",
    duration: "4 Weeks",
  },
  {
    icon: <FaReact />,
    title: "React.js",
    level: "Intermediate",
    duration: "4 Weeks",
  },
  {
    icon: <FaNodeJs />,
    title: "Node.js",
    level: "Intermediate",
    duration: "3 Weeks",
  },
  {
    icon: <FaDatabase />,
    title: "MySQL",
    level: "Intermediate",
    duration: "2 Weeks",
  },
];

const Resources = () => {
  return (
    <main className="section resources-page">
      <div className="container resources-container">

        <div className="resources-header">
          <span className="page-badge">
            Learning Resources
          </span>

          <h1 className="section-title">
            Recommended Learning Path
          </h1>

          <p>
            Explore the essential technologies and skills
            required to start your Full Stack Developer journey.
          </p>
        </div>

        <div className="resources-grid">

          {resources.map((item, index) => (
            <div
              className="resource-card"
              key={index}
            >

              <div className="resource-icon">
                {item.icon}
              </div>

              <h2>{item.title}</h2>

              <div className="resource-info">
                <span>{item.level}</span>
                <span>{item.duration}</span>
              </div>

              <button
                type="button"
                className="resource-btn"
                onClick={() => {
                  alert(`Start learning ${item.title}`);
                }}
              >
                Start Learning
              </button>

            </div>
          ))}

        </div>

      </div>
    </main>
  );
};

export default Resources;