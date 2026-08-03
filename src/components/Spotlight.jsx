import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Spotlight({ containerRef }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 60, damping: 20 });
  const springY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    function handleMove(e) {
      const rect = node.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    }

    node.addEventListener("mousemove", handleMove);
    return () => node.removeEventListener("mousemove", handleMove);
  }, [containerRef, x, y]);

  return (
    <motion.div
      className="spotlight"
      style={{
        left: springX,
        top: springY,
      }}
    />
  );
}
