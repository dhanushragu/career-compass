import "./Roadmaps.css";
import {
  FaLaptopCode,
  FaDatabase,
  FaServer,
  FaRocket,
} from "react-icons/fa";

const roadmap = [
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    icon: <FaDatabase />,
    title: "Database",
    skills: ["MySQL", "SQL", "Database Design"],
  },
  {
    icon: <FaRocket />,
    title: "Deployment",
    skills: ["Git", "GitHub", "Vercel"],
  },
];

const Roadmaps = () => {
  return (
    <main className="section roadmap-page">
      <div className="container roadmap-container">

        <div className="roadmap-header">
          <span className="page-badge">
            Learning Roadmap
          </span>

          <h1 className="section-title">
            Full Stack Developer Roadmap
          </h1>

          <p>
            Follow this step-by-step roadmap to build the skills
            required for a Full Stack Developer career.
          </p>
        </div>

        <div className="roadmap-grid">

          {roadmap.map((item, index) => (
            <div
              className="roadmap-card"
              key={index}
            >

              <div className="roadmap-step">
                Step {index + 1}
              </div>

              <div className="roadmap-icon">
                {item.icon}
              </div>

              <h2>
                {item.title}
              </h2>

              <ul>
                {item.skills.map((skill, i) => (
                  <li key={i}>
                    {skill}
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

      </div>
    </main>
  );
};

export default Roadmaps;