import Hero from "../../components/sections/Hero/Hero";
import Features from "../../components/sections/Features/Features";
import Categories from "../../components/sections/Categories/Categories";
import AssessmentPreview from "../../components/sections/AssessmentPreview/AssessmentPreview";
import Roadmaps from "../../components/sections/Roadmaps/Roadmaps";
import Statistics from "../../components/sections/Statistics/Statistics";
import Testimonials from "../../components/sections/Testimonials/Testimonials";
import FAQ from "../../components/sections/FAQ/FAQ";
import CTA from "../../components/sections/CTA/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Categories />
      <AssessmentPreview />
      <Roadmaps />
      <Statistics />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;