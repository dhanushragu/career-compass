import "./Admin.css";
import {
  FaUsers,
  FaBriefcase,
  FaClipboardCheck,
  FaChartLine
} from "react-icons/fa";

const Admin = () => {
  return (
    <main className="section admin-page">
      <div className="container">

        <div className="admin-header">
          <span className="page-badge">
            Admin Panel
          </span>

          <h1 className="section-title">
            CareerCompass Dashboard
          </h1>

          <p>
            Manage platform activity and monitor career guidance services.
          </p>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <FaUsers />
            </div>

            <div>
              <h2>120</h2>
              <p>Total Users</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <FaBriefcase />
            </div>

            <div>
              <h2>5</h2>
              <p>Career Paths</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <FaClipboardCheck />
            </div>

            <div>
              <h2>86</h2>
              <p>Assessments</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <FaChartLine />
            </div>

            <div>
              <h2>72%</h2>
              <p>Completion Rate</p>
            </div>
          </div>

        </div>

        <div className="admin-content">

          <div className="admin-panel-card">
            <h2>Platform Overview</h2>

            <p>
              CareerCompass helps students discover suitable career paths
              through assessments, learning roadmaps and career resources.
            </p>

            <div className="admin-info-list">
              <div>
                <span>Registered Users</span>
                <strong>120</strong>
              </div>

              <div>
                <span>Completed Assessments</span>
                <strong>86</strong>
              </div>

              <div>
                <span>Available Career Paths</span>
                <strong>5</strong>
              </div>
            </div>
          </div>

          <div className="admin-panel-card">
            <h2>Popular Career Paths</h2>

            <div className="career-stat">
              <span>Full Stack Developer</span>
              <strong>35%</strong>
            </div>

            <div className="career-stat">
              <span>Data Analyst</span>
              <strong>25%</strong>
            </div>

            <div className="career-stat">
              <span>UI / UX Designer</span>
              <strong>18%</strong>
            </div>

            <div className="career-stat">
              <span>Cloud Engineer</span>
              <strong>12%</strong>
            </div>

            <div className="career-stat">
              <span>AI Engineer</span>
              <strong>10%</strong>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
};

export default Admin;