import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp } from "../animations/motion";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`section ${className}`}>
      <motion.div
        className="section-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        variants={fadeUp}
      >
        {eyebrow && <span>{eyebrow}</span>}
        <h2>{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}
