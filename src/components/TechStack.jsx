import React from 'react';
import { motion } from 'framer-motion';

const rowOne = [
  'React', 'Next.js', 'Figma', 'Framer', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vercel',
  'React', 'Next.js', 'Figma', 'Framer', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Vercel',
];

const rowTwo = [
  'GitHub', 'Adobe Suite', 'Shopify', 'Three.js', 'GSAP', 'Sanity CMS', 'Webflow',
  'GitHub', 'Adobe Suite', 'Shopify', 'Three.js', 'GSAP', 'Sanity CMS', 'Webflow',
];

const ToolPill = ({ name }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '10px 24px',
      border: '1px solid var(--border)',
      borderRadius: '100px',
      fontFamily: 'var(--font-sans)',
      fontSize: '10px',
      fontWeight: 500,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'var(--dim)',
      whiteSpace: 'nowrap',
      transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
      flexShrink: 0,
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.color = 'var(--bg)';
      e.currentTarget.style.borderColor = 'var(--fg)';
      e.currentTarget.style.background = 'var(--fg)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.color = 'rgba(27,26,26,0.45)';
      e.currentTarget.style.borderColor = 'var(--border)';
      e.currentTarget.style.background = 'transparent';
    }}
    className="hoverable"
  >
    {name}
  </span>
);

const TechStack = () => {
  return (
    <section
      className="section-pad"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        overflow: 'hidden',
      }}
    >
      {/* ── Header ── */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(60px, 8vw, 100px)' }}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            display: 'block',
            marginBottom: '24px',
          }}
        >
          Technologies & platforms we master
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          Our <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Toolkit</span>
        </motion.h2>
      </div>

      {/* ── Row 1 — scrolls left (default) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        style={{ overflow: 'hidden', marginBottom: '16px' }}
      >
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            gap: '12px',
            animationDuration: '40s',
          }}
        >
          {rowOne.map((tool, i) => (
            <ToolPill key={`r1-${i}`} name={tool} />
          ))}
        </div>
      </motion.div>

      {/* ── Row 2 — scrolls right (reverse) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.35 }}
        viewport={{ once: true }}
        style={{ overflow: 'hidden' }}
      >
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            gap: '12px',
            animationDirection: 'reverse',
            animationDuration: '40s',
          }}
        >
          {rowTwo.map((tool, i) => (
            <ToolPill key={`r2-${i}`} name={tool} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TechStack;
