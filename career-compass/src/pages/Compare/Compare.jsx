import "./Compare.css";

const careers = [
  {
    title: "Full Stack Developer",
    salary: "₹6 - ₹18 LPA",
    demand: "Very High",
    skills: "HTML, CSS, JavaScript, React, Node.js, MySQL",
  },
  {
    title: "Data Analyst",
    salary: "₹5 - ₹14 LPA",
    demand: "High",
    skills: "Excel, SQL, Python, Power BI",
  },
  {
    title: "UI / UX Designer",
    salary: "₹5 - ₹12 LPA",
    demand: "High",
    skills: "Figma, Adobe XD, Wireframing",
  },
];

const Compare = () => {
  return (
    <main className="section compare-page">
      <div className="container compare-container">

        <div className="compare-header">
          <span className="page-badge">
            Career Comparison
          </span>

          <h1 className="section-title">
            Compare Career Paths
          </h1>

          <p>
            Compare different career paths based on salary,
            demand and required skills.
          </p>
        </div>

        <div className="compare-table-wrapper">
          <div className="compare-table">
            <table>
              <thead>
                <tr>
                  <th>Career</th>
                  <th>Average Salary</th>
                  <th>Demand</th>
                  <th>Required Skills</th>
                </tr>
              </thead>

              <tbody>
                {careers.map((career, index) => (
                  <tr key={index}>
                    <td className="career-name">
                      {career.title}
                    </td>

                    <td className="salary">
                      {career.salary}
                    </td>

                    <td>
                      <span
                        className={`demand-badge ${
                          career.demand === "Very High"
                            ? "very-high"
                            : "high"
                        }`}
                      >
                        {career.demand}
                      </span>
                    </td>

                    <td className="skills">
                      {career.skills}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
};

export default Compare;