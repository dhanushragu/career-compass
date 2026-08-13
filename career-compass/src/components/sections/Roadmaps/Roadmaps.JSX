import "./Roadmaps.css";
import { FaCode, FaDatabase, FaCloud, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";

const roadmaps = [
  {
    icon: <FaCode />,
    title: "Frontend Developer",
    skills: "HTML • CSS • JavaScript • React"
  },
  {
    icon: <FaDatabase />,
    title: "Data Analyst",
    skills: "Excel • SQL • Python • Power BI"
  },
  {
    icon: <FaCloud />,
    title: "Cloud Engineer",
    skills: "Linux • AWS • Docker • Kubernetes"
  },
  {
    icon: <FaRobot />,
    title: "AI Engineer",
    skills: "Python • Machine Learning • Deep Learning"
  }
];

const Roadmaps = () => {

  return (

    <section className="roadmaps section">

      <div className="container">

        <motion.h2
          className="section-title"
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.7}}
          viewport={{once:true}}
        >
          Popular Learning Roadmaps
        </motion.h2>

        <p className="section-subtitle">
          Follow structured learning paths created for beginners to become
          industry-ready professionals.
        </p>

        <div className="roadmap-grid">

          {
            roadmaps.map((item,index)=>(

              <motion.div
                key={index}
                className="roadmap-card card"
                initial={{opacity:0,y:50}}
                whileInView={{opacity:1,y:0}}
                transition={{
                  delay:index*0.15,
                  duration:0.6
                }}
                viewport={{once:true}}
              >

                <div className="roadmap-icon">

                  {item.icon}

                </div>

                <h3>{item.title}</h3>

                <p>{item.skills}</p>

                <button className="btn btn-primary">

                  View Roadmap

                </button>

              </motion.div>

            ))
          }

        </div>

      </div>

    </section>

  );

};

export default Roadmaps;