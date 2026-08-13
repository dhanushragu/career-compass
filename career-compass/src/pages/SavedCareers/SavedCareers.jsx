import "./SavedCareers.css";
import { FaBookmark, FaLaptopCode, FaDatabase, FaPaintBrush } from "react-icons/fa";

const careers = [
  {
    icon: <FaLaptopCode />,
    title: "Full Stack Developer",
    salary: "₹6 - ₹18 LPA"
  },
  {
    icon: <FaDatabase />,
    title: "Data Analyst",
    salary: "₹5 - ₹14 LPA"
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Designer",
    salary: "₹5 - ₹12 LPA"
  }
];

const SavedCareers = () => {
  return (
    <main className="section">
      <div className="container">

        <span className="page-badge">
          Saved Careers
        </span>

        <h1 className="section-title">
          Your Favourite Career Paths
        </h1>

        <div className="saved-grid">

          {careers.map((career,index)=>(

            <div
              className="saved-card"
              key={index}
            >

              <div className="saved-icon">

                {career.icon}

              </div>

              <h2>

                {career.title}

              </h2>

              <p>

                {career.salary}

              </p>

              <button className="btn btn-primary">

                View Details

              </button>

            </div>

          ))}

        </div>

      </div>
    </main>
  );
};

export default SavedCareers;