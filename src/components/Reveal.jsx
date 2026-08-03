import { motion } from "framer-motion";

// Wraps content so it fades + rises into view once, the first time it
// crosses into the viewport. `delay` lets sibling elements stagger.
export default function Reveal({ children, delay = 0, y = 22, className, as = "div" }) {
  const Comp = motion[as] || motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
