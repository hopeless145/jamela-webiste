import { motion } from "framer-motion";

export function SectionHeading({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`text-4xl md:text-5xl lg:text-6xl text-center mb-8 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60 ${className}`}
    >
      {children}
    </motion.h2>
  );
}
