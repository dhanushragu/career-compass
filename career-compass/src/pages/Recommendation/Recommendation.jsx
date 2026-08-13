import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Recommendation.css";

const careerResults = [
  {
    title: "Full Stack Developer",
    description:
      "A strong match for users interested in building websites and applications.",
    skills: "HTML, CSS, JavaScript, React, Node.js, MySQL",
  },
  {
    title: "Data Analyst",
    description:
      "A good match for users who enjoy working with numbers, data and analysis.",
    skills: "Excel, SQL, Python, Power BI",
  },
  {
    title: "Database Developer",
    description:
      "A good match for users interested in databases, SQL and data management.",
    skills: "SQL, MySQL, Database Design, Data Modeling",
  },
  {
    title: "UI / UX Designer",
    description:
      "A good match for creative users interested in designing digital experiences.",
    skills: "UI Design, UX Research, Figma, Prototyping",
  },
  {
    title: "Cloud Engineer",
    description:
      "A good match for users interested in infrastructure, systems and cloud technologies.",
    skills: "Linux, Networking, AWS, Azure, Docker",
  },
  {
    title: "AI Engineer",
    description:
      "A good match for users interested in programming, machine learning and intelligent systems.",
    skills: "Python, Machine Learning, Statistics, NumPy",
  },
];

const Recommendation = () => {
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendation = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/assessment/latest",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.status === 404) {
          setRecommendation(null);
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load recommendation"
          );
        }

        const recommendedCareer =
          data?.assessment?.recommendedCareer;

        if (!recommendedCareer) {
          setRecommendation(null);
          return;
        }

        const result = careerResults.find(
          (career) => career.title === recommendedCareer
        );

        setRecommendation(result || null);
      } catch (error) {
        console.error("Recommendation Error:", error);
        setRecommendation(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendation();
  }, []);

  if (loading) {
    return (
      <main className="section recommendation-page">
        <div className="container recommendation-container">
          <div className="recommendation-card">
            <h2>Loading Recommendation...</h2>
            <p>
              Please wait while we load your career recommendation.
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!recommendation) {
    return (
      <main className="section recommendation-page">
        <div className="container recommendation-container">
          <div className="recommendation-card">
            <span className="page-badge">
              Career Recommendation
            </span>

            <h1>No Assessment Found</h1>

            <p>
              Please complete the career assessment first to receive
              your personalized career recommendation.
            </p>

            <Link
              to="/assessment"
              className="recommendation-btn"
            >
              Take Assessment
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="section recommendation-page">
      <div className="container recommendation-container">

        <div className="recommendation-header">
          <span className="page-badge">
            Career Recommendation
          </span>

          <h1>
            Your Recommended Career
          </h1>

          <p>
            Based on your assessment answers, this career path
            is the strongest match for you.
          </p>
        </div>

        <div className="recommendation-card">

          <div className="recommendation-badge">
            Best Match
          </div>

          <h2>
            {recommendation.title}
          </h2>

          <p>
            {recommendation.description}
          </p>

          <div className="recommendation-skills">
            <h3>
              Recommended Skills
            </h3>

            <p>
              {recommendation.skills}
            </p>
          </div>

          <div className="recommendation-actions">

            <Link
              to={`/career-details?career=${encodeURIComponent(
                recommendation.title
              )}`}
              className="recommendation-btn"
            >
              View Career Details
            </Link>

            <Link
              to="/assessment"
              className="recommendation-secondary-btn"
            >
              Retake Assessment
            </Link>

          </div>

        </div>
      </div>
    </main>
  );
};

export default Recommendation;