import "./Testimonials.css";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Computer Science Student",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "CareerCompass helped me identify Full Stack Development as the best career for my skills. The learning roadmap made my preparation much easier.",
  },
  {
    id: 2,
    name: "Priya Nair",
    role: "Electronics Student",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "The assessment was simple to use and gave useful recommendations. I now have a clear learning path toward Data Analytics.",
  },
  {
    id: 3,
    name: "Arun Kumar",
    role: "Final Year Student",
    image: "https://i.pravatar.cc/150?img=15",
    review:
      "This platform gave me confidence to choose the right career. The interface is clean and very easy to understand.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials section">
      <div className="container">

        <div className="section-heading">
          <h2 className="section-title">
            What Students Say
          </h2>

          <p className="section-subtitle">
            Success stories from students who explored careers using CareerCompass.
          </p>
        </div>

        <div className="testimonial-grid">

          {testimonials.map((item, index) => (
            <motion.div
              className="testimonial-card"
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <div className="testimonial-top">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>

                  <h3>{item.name}</h3>

                  <span>{item.role}</span>

                </div>

              </div>

              <div className="stars">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="review">

                "{item.review}"

              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;