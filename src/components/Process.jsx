import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understand your business goals, constraints, and the problem worth solving.',
    detail: 'Research · Audit · Scoping',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Plan the architecture, map the user experience, and lock in the technical spec.',
    detail: 'Architecture · UI/UX · Tech Specs',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Develop, integrate, and test until the product is solid end-to-end.',
    detail: 'Development · QA · Integrations',
  },
  {
    num: '04',
    title: 'Launch',
    desc: 'Deploy to production and stay hands-on through monitoring and support.',
    detail: 'Deployment · Monitoring · Support',
  },
];

const Process = () => {
  return (
    <section id="process" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <style>{`
        .process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        @media (max-width: 767px) {
          .process-grid {
            grid-template-columns: 1fr;
          }
          .process-connector { display: none !important; }
        }
      `}</style>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '64px' }}
        >
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            display: 'block',
            marginBottom: '16px',
          }}>
            How We Work
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            lineHeight: 1,
            maxWidth: '900px',
          }}>
            A rigorous process for{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>exceptional</span>{' '}
            outcomes.
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="process-grid">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.8 }}
              viewport={{ once: true }}
              style={{
                position: 'relative',
                paddingRight: idx < steps.length - 1 ? '32px' : '0',
                paddingTop: '32px',
              }}
            >
              {/* Connector line + dot row */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '28px', position: 'relative' }}>
                {/* Dot */}
                <div style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: '2px solid var(--accent)',
                  background: 'var(--bg)',
                  flexShrink: 0,
                  zIndex: 1,
                }} />
                {/* Line to next step */}
                {idx < steps.length - 1 && (
                  <motion.div
                    className="process-connector"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ delay: idx * 0.12 + 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    style={{
                      flex: 1,
                      height: '1px',
                      background: 'var(--border)',
                      transformOrigin: 'left',
                    }}
                  />
                )}
              </div>

              {/* Step number */}
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                color: 'var(--accent)',
                display: 'block',
                marginBottom: '12px',
              }}>
                {step.num}
              </span>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)',
                fontWeight: 400,
                color: 'var(--fg)',
                marginBottom: '12px',
                lineHeight: 1.1,
              }}>
                {step.title}
              </h3>

              {/* Description */}
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                lineHeight: 1.7,
                color: 'var(--muted)',
                marginBottom: '20px',
                paddingRight: '16px',
              }}>
                {step.desc}
              </p>

              {/* Detail tags */}
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '9px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--dim)',
              }}>
                {step.detail}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
