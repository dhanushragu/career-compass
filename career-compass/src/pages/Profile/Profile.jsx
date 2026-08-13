import { useEffect, useState } from "react";
import "./Profile.css";
import {
  FaUserCircle,
  FaEnvelope,
  FaGraduationCap,
} from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Invalid user data");
      }
    }
  }, []);

  if (!user) {
    return (
      <main className="section profile-loading">
        <div className="container">
          <h2>Loading Profile...</h2>
        </div>
      </main>
    );
  }

  return (
    <main className="section profile-page">
      <div className="container">

        <div className="profile-header">
          <span className="page-badge">
            My Profile
          </span>

          <h1>Profile</h1>

          <p>
            View and manage your CareerCompass account information.
          </p>
        </div>

        <div className="profile-card">

          <div className="profile-avatar">
            <FaUserCircle />
          </div>

          <div className="profile-info">

            <h2>{user.name}</h2>

            <div className="profile-detail">
              <FaEnvelope />
              <span>{user.email}</span>
            </div>

            <div className="profile-detail">
              <FaGraduationCap />
              <span>CareerCompass Student</span>
            </div>

          </div>

        </div>

        <div className="profile-sections">

          <div className="profile-section-card">

            <h2>Account Information</h2>

            <div className="profile-field">
              <label>Full Name</label>

              <div className="profile-value">
                {user.name}
              </div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>

              <div className="profile-value">
                {user.email}
              </div>
            </div>

          </div>

          <div className="profile-section-card">

            <h2>Career Journey</h2>

            <p>
              Complete your career assessment to discover
              suitable career paths based on your interests,
              skills and preferences.
            </p>

            <button
              className="profile-action-btn"
              onClick={() => {
                window.location.href = "/assessment";
              }}
            >
              Start Career Assessment
            </button>

          </div>

        </div>

      </div>
    </main>
  );
};

export default Profile;