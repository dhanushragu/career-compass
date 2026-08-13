import { useEffect, useState } from "react";
import "./Dashboard.css";
import { motion } from "framer-motion";

import {
  FaUserGraduate,
  FaClipboardCheck,
  FaBookOpen,
  FaBookmark,
} from "react-icons/fa";

const Dashboard = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    // If user is not logged in
    if (!token) {
      window.location.href = "/login";
      return;
    }

    // Get logged-in user from localStorage
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Invalid user data");
      }
    }

  }, []);

  const cards = [
    {
      icon: <FaClipboardCheck />,
      title: "Assessments",
      value: "05",
    },
    {
      icon: <FaBookOpen />,
      title: "Learning Roadmaps",
      value: "18",
    },
    {
      icon: <FaBookmark />,
      title: "Saved Careers",
      value: "12",
    },
  ];

  return (
    <main className="section">

      <div className="container">

        {/* DASHBOARD HEADER */}
        <motion.div
          className="dashboard-header"
          initial={{
            opacity: 0,
            y: 40
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
        >

          <div>

            <span className="page-badge">
              Dashboard
            </span>

            <h1>
              Welcome Back
              {user?.name ? `, ${user.name}` : ""}
            </h1>

            <p>
              Track your learning progress and explore
              your career journey.
            </p>

          </div>

          <div className="profile-circle">
            <FaUserGraduate />
          </div>

        </motion.div>


        {/* DASHBOARD CARDS */}
        <div className="dashboard-grid">

          {cards.map((card, index) => (

            <motion.div
              key={index}
              className="dashboard-card"

              initial={{
                opacity: 0,
                y: 40
              }}

              whileInView={{
                opacity: 1,
                y: 0
              }}

              transition={{
                delay: index * 0.2
              }}

              viewport={{
                once: true
              }}
            >

              <div className="card-icon">
                {card.icon}
              </div>

              <h2>
                {card.value}
              </h2>

              <p>
                {card.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </main>
  );
};

export default Dashboard;