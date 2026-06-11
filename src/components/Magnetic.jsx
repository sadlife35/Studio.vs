import React, { useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

/**
 * A wrapper component that pulls its child element toward the mouse pointer
 * when the mouse hover is close, creating a "magnetic" effect.
 */
export const Magnetic = ({ children, range = 50 }) => {
  const ref = useRef(null);

  // Configuration for smooth spring animation
  const x = useSpring(0, { stiffness: 70, damping: 15, mass: 0.5 });
  const y = useSpring(0, { stiffness: 70, damping: 15, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.hypot(distanceX, distanceY);

    if (distance < range) {
      // Pull strength decreases as distance increases (quadratic dropoff)
      const force = 1 - distance / range;
      x.set(distanceX * 0.4 * force);
      y.set(distanceY * 0.4 * force);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
