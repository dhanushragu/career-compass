import { useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "./CareerDetails.css";

const careerData = {
  "Full Stack Developer": {
    title: "Full Stack Developer",
    description:
      "Build complete web applications by working with both frontend and backend technologies.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Git & GitHub",
    ],
    roadmap: [
      "Learn HTML, CSS and JavaScript",
      "Learn React.js",
      "Learn Node.js and Express.js",
      "Learn MySQL and database concepts",
      "Build full stack projects",
      "Learn Git and GitHub",
    ],
  },

  "Data Analyst": {
    title: "Data Analyst",
    description:
      "Analyze data, create meaningful insights and support business decisions using data.",
    skills: [
      "Excel",
      "SQL",
      "Python",
      "Pandas",
      "Power BI",
      "Data Cleaning",
      "Data Visualization",
      "Statistics",
    ],
    roadmap: [
      "Learn Excel",
      "Learn SQL",
      "Learn Python",
      "Learn Pandas and NumPy",
      "Learn Power BI",
      "Build data analytics projects",
    ],
  },

  "Database Developer": {
    title: "Database Developer",
    description:
      "Design, manage and optimize databases to store, organize and retrieve application data efficiently.",
    skills: [
      "SQL",
      "MySQL",
      "Database Design",
      "Database Management",
      "Data Modeling",
      "Query Optimization",
      "Stored Procedures",
      "Git",
    ],
    roadmap: [
      "Learn database fundamentals",
      "Learn SQL",
      "Learn MySQL",
      "Learn database design and normalization",
      "Practice complex SQL queries",
      "Build database projects",
    ],
  },

  "UI / UX Designer": {
    title: "UI / UX Designer",
    description:
      "Design user-friendly and visually appealing digital experiences for web and mobile applications.",
    skills: [
      "UI Design",
      "UX Research",
      "Wireframing",
      "Prototyping",
      "Figma",
      "User Research",
      "Responsive Design",
      "Design Systems",
    ],
    roadmap: [
      "Learn UI/UX fundamentals",
      "Learn Figma",
      "Practice wireframing",
      "Learn prototyping",
      "Study user research",
      "Build a design portfolio",
    ],
  },

  "Cloud Engineer": {
    title: "Cloud Engineer",
    description:
      "Design, deploy and maintain applications and infrastructure using cloud technologies.",
    skills: [
      "Cloud Computing",
      "AWS",
      "Microsoft Azure",
      "Linux",
      "Networking",
      "Docker",
      "Git",
      "Cloud Security",
    ],
    roadmap: [
      "Learn networking fundamentals",
      "Learn Linux",
      "Learn cloud fundamentals",
      "Learn AWS or Azure",
      "Learn Docker",
      "Build cloud projects",
    ],
  },

  "AI Engineer": {
    title: "AI Engineer",
    description:
      "Develop intelligent applications using machine learning, data processing and AI technologies.",
    skills: [
      "Python",
      "Machine Learning",
      "Statistics",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Deep Learning",
      "Model Deployment",
    ],
    roadmap: [
      "Learn Python",
      "Learn mathematics and statistics",
      "Learn Pandas and NumPy",
      "Learn machine learning",
      "Build ML projects",
      "Learn model deployment",
    ],
  },
};

const CareerDetails = () => {
  const [searchParams] = useSearchParams();

  const careerName = searchParams.get("career");

  const career = careerData[careerName];

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [careerName]);

  if (!career) {
    return (
      <main className="career-details-page">
        <div className="career-details-container">

          <div className="career-not-found">

            <span className="career-badge">
              Career Details
            </span>

            <h1>
              Career Not Found
            </h1>

            <p>
              The selected career could not be found. Please return
              to the Careers page and select a career.
            </p>

            <Link
              to="/careers"
              className="career-back-btn"
            >
              Back to Careers
            </Link>

          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="career-details-page">

      <div className="career-details-container">

        {/* CAREER HERO */}

        <section className="career-hero">

          <span className="career-badge">
            Career Path
          </span>

          <h1>
            {career.title}
          </h1>

          <p>
            {career.description}
          </p>

          <Link
            to="/assessment"
            className="career-primary-btn"
          >
            Take Assessment
          </Link>

        </section>


        {/* REQUIRED SKILLS */}

        <section className="career-section">

          <h2>
            Required Skills
          </h2>

          <div className="skills-grid">

            {career.skills.map((skill, index) => (

              <div
                className="skill-card"
                key={index}
              >

                <span>
                  ✓
                </span>

                <p>
                  {skill}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* LEARNING ROADMAP */}

        <section className="career-section">

          <h2>
            Learning Roadmap
          </h2>

          <div className="roadmap">

            {career.roadmap.map((step, index) => (

              <div
                className="roadmap-item"
                key={index}
              >

                <div className="roadmap-number">
                  {index + 1}
                </div>

                <div>

                  <h3>
                    Step {index + 1}
                  </h3>

                  <p>
                    {step}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </section>


        {/* CALL TO ACTION */}

        <section className="career-cta">

          <h2>
            Ready to Start Your Career Journey?
          </h2>

          <p>
            Take the assessment and discover the career path
            that best matches your interests and skills.
          </p>

          <Link
            to="/assessment"
            className="career-primary-btn"
          >
            Start Assessment
          </Link>

        </section>

      </div>

    </main>
  );
};

export default CareerDetails;