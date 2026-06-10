import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp } from "../animations/motion";

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.article
      className={`glass-card ${className}`}
      variants={fadeUp}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      {children}
    </motion.article>
  );
}
