import "./Categories.css";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaChartBar,
  FaRobot,
  FaCloud,
  FaShieldAlt,
  FaPaintBrush,
  FaCogs,
  FaBug,
  FaMobileAlt,
  FaServer,
} from "react-icons/fa";

const Categories = () => {

  const careers = [

    {
      icon:<FaCode/>,
      title:"Frontend Developer"
    },

    {
      icon:<FaServer/>,
      title:"Backend Developer"
    },

    {
      icon:<FaLaptopCode/>,
      title:"Full Stack Developer"
    },

    {
      icon:<FaDatabase/>,
      title:"Data Analyst"
    },

    {
      icon:<FaChartBar/>,
      title:"Data Scientist"
    },

    {
      icon:<FaRobot/>,
      title:"AI Engineer"
    },

    {
      icon:<FaCloud/>,
      title:"Cloud Engineer"
    },

    {
      icon:<FaShieldAlt/>,
      title:"Cyber Security"
    },

    {
      icon:<FaPaintBrush/>,
      title:"UI / UX Designer"
    },

    {
      icon:<FaCogs/>,
      title:"DevOps Engineer"
    },

    {
      icon:<FaBug/>,
      title:"Software Tester"
    },

    {
      icon:<FaMobileAlt/>,
      title:"Mobile App Developer"
    }

  ];

  return (

    <section className="categories section">

      <div className="container">

        <h2 className="section-title">
          Explore Career Categories
        </h2>

        <p className="section-subtitle">

          Discover popular technology careers and learn
          the skills required to build your dream career.

        </p>

        <div className="categories-grid">

          {

            careers.map((career,index)=>(

              <div
                className="category-card card"
                key={index}
              >

                <div className="category-icon">

                  {career.icon}

                </div>

                <h3>

                  {career.title}

                </h3>

                <button className="btn btn-primary">

                  View Details

                </button>

              </div>

            ))

          }

        </div>

      </div>

    </section>

  );

};

export default Categories;