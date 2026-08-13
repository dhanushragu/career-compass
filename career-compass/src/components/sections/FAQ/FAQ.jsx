import "./FAQ.css";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

const faqData = [
  {
    question: "What is CareerCompass?",
    answer:
      "CareerCompass is a rule-based career guidance platform that helps students discover suitable career paths, learning roadmaps, and resources based on their interests and skills.",
  },
  {
    question: "Is the career assessment free?",
    answer:
      "Yes. The career assessment is completely free and provides personalized recommendations based on your answers.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No. You can explore careers and take assessments without creating an account. An account is only required to save your progress.",
  },
  {
    question: "Can I access CareerCompass on mobile?",
    answer:
      "Yes. CareerCompass is fully responsive and works on desktop, tablet, and mobile devices.",
  },
  {
    question: "Will more career paths be added?",
    answer:
      "Yes. We regularly update CareerCompass with new career paths, learning resources, and roadmaps.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(0);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq section">
      <div className="container">

        <div className="section-heading">
          <h2 className="section-title">
            Frequently Asked Questions
          </h2>

          <p className="section-subtitle">
            Everything you need to know about CareerCompass.
          </p>
        </div>

        <div className="faq-container">

          {faqData.map((item, index) => (

            <motion.div
              className={`faq-item ${active === index ? "active" : ""}`}
              key={index}
              layout
            >

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <span>{item.question}</span>

                <FaChevronDown
                  className={active === index ? "rotate" : ""}
                />

              </button>

              <AnimatePresence>

                {active === index && (

                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >

                    <p>{item.answer}</p>

                  </motion.div>

                )}

              </AnimatePresence>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;