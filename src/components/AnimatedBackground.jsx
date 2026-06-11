import React, { useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const AnimatedBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      overflow: 'hidden',
      background: 'var(--bg)',
      pointerEvents: 'none',
    }}>
      {/* Grid Overlay — static, no cost */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(to right, rgba(var(--grid-line), 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(var(--grid-line), 0.04) 1px, transparent 1px)
        `,
        backgroundSize: '100px 100px',
        opacity: 0.8,
      }} />

      {/* Blob A — no blur, will-change keeps it on GPU */}
      <motion.div
        animate={{ x: [0, 80, -40, 0], y: [0, -60, 50, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(184,90,56,0.07) 0%, rgba(184,90,56,0) 70%)',
          willChange: 'transform',
        }}
      />

      {/* Blob B */}
      <motion.div
        animate={{ x: [0, -80, 40, 0], y: [0, 80, -60, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          bottom: '-20%',
          right: '-15%',
          width: '65vw',
          height: '65vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(194,159,104,0.05) 0%, rgba(194,159,104,0) 70%)',
          willChange: 'transform',
        }}
      />

      {/* Cursor spotlight — no blur, GPU layer */}
      <motion.div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(184,90,56,0.06) 0%, rgba(184,90,56,0) 65%)',
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          top: 0,
          left: 0,
          willChange: 'transform',
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
