import { motion, useScroll, useSpring } from "framer-motion";
import { Shell } from "./layouts/Shell";
import { Hero } from "./sections/Hero";
import { About, Achievements, Certifications, Contact, Experience, Projects, Skills, Timeline } from "./sections/ContentSections";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <>
      <motion.div className="progress" style={{ scaleX }} />
      <Shell>
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <Certifications />
        <Contact />
      </Shell>
    </>
  );
}
