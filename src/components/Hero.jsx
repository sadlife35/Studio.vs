import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hero3DBackground from './Hero3DBackground';

const AnimatedWord = ({ children, delay }) => (
  <span style={{ overflow: 'hidden', display: 'inline-block', paddingBottom: '0.25em', marginBottom: '-0.25em' }}>
    <motion.span
      initial={{ y: '110%', rotate: 3 }}
      animate={{ y: '0%', rotate: 0 }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: 'inline-block', verticalAlign: 'top' }}
    >
      {children}
    </motion.span>
  </span>
);

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ['0%', '15%']);

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'flex-end',
        paddingTop: 'clamp(140px, 15vh, 200px)',
        paddingBottom: 'clamp(60px, 10vw, 120px)',
        overflow: 'hidden',
      }}
    >
      {/* 3D Animated Background */}
      <motion.div style={{ position: 'absolute', inset: '-10% 0', zIndex: 0, y: bgY }}>
        <Hero3DBackground />
      </motion.div>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--hero-overlay)',
        zIndex: 1,
      }} />

      {/* Content */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 clamp(24px, 5vw, 48px)',
          opacity: textOpacity,
          y: textY,
        }}
      >

        <h1 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(3rem, 7vw, 6.5rem)',
          lineHeight: 0.95,
          marginBottom: '32px',
          maxWidth: '1100px',
          fontWeight: 400,
        }}>
          <AnimatedWord delay={0.3}>Custom</AnimatedWord>{' '}
          <AnimatedWord delay={0.4}>Software,</AnimatedWord><br />
          <AnimatedWord delay={0.5}>
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Websites</span>
          </AnimatedWord>{' '}
          <AnimatedWord delay={0.6}>&</AnimatedWord>{' '}
          <AnimatedWord delay={0.7}>AI</AnimatedWord>{' '}
          <AnimatedWord delay={0.8}>Solutions</AnimatedWord><br />
          <AnimatedWord delay={0.9}>Built</AnimatedWord>{' '}
          <AnimatedWord delay={1.0}>for</AnimatedWord>{' '}
          <AnimatedWord delay={1.1}>Business</AnimatedWord>{' '}
          <AnimatedWord delay={1.2}>Growth.</AnimatedWord>
        </h1>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '32px',
            paddingTop: '32px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '15px',
            lineHeight: 1.7,
            color: 'var(--muted)',
            maxWidth: '580px',
            marginBottom: '40px',
          }}>
            We help businesses streamline operations, improve customer experience, and increase efficiency through custom websites, inventory management systems, and AI-powered automation.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px', marginBottom: '48px' }}>
            <a
              href="#work"
              className="hoverable"
              data-cursor="go"
              style={{
                padding: '16px 36px',
                background: 'var(--fg)',
                color: 'var(--bg)',
                border: '1px solid var(--fg)',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'inline-block',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--fg)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--fg)';
                e.currentTarget.style.color = 'var(--bg)';
              }}
            >
              View Our Work
            </a>
            <a
              href="#contact"
              className="hoverable hover-line"
              data-cursor="go"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >
              Start a Project →
            </a>
          </div>

        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '9px',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--dim)',
        }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '32px',
            background: 'var(--scroll-indicator)',
          }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
