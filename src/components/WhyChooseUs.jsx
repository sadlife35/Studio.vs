import React from 'react';
import { motion } from 'framer-motion';

const reasons = [
  { title: 'Custom-built solutions', desc: 'Software built specifically for your workflow, with no unnecessary bloat or licensing fees.' },
  { title: 'Fast communication and support', desc: 'Direct, responsive collaboration. No middlemen or ticketing systems to slow you down.' },
  { title: 'Modern technology stack', desc: 'High-performance, secure, and scalable frameworks that stand the test of time.' },
  { title: 'AI-first approach', desc: 'Intelligent automation engineered to eliminate manual drag and supercharge efficiency.' },
  { title: 'Scalable systems built for growth', desc: 'Architectures designed to grow seamlessly alongside your operations and customer base.' },
  { title: 'Direct access to the founders', desc: 'Work directly with the technical creators who are personally invested in your project.' },
  { title: '100% Code Ownership', desc: 'No vendor lock-in or subscription traps. You own the complete source code and system assets.' },
  { title: 'Reliable Post-Launch Support', desc: 'We provide active monitoring, technical updates, and immediate troubleshooting post-deployment.' },
];

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '80px' }}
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
            Our Value
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            lineHeight: 1,
          }}>
            Why Businesses{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Choose Us</span>
          </h2>
        </motion.div>

        {/* Reasons Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1px',
          background: 'var(--border)',
          border: '1px solid var(--border)',
        }}>
          {reasons.map((r, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.8 }}
              viewport={{ once: true }}
              className="hoverable"
              style={{
                background: 'var(--bg)',
                padding: 'clamp(28px, 4vw, 44px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                transition: 'background 0.5s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--bg)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  color: 'var(--bg)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '9px',
                  fontWeight: 700,
                }}>
                  ✓
                </span>
                <h3 style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                  color: 'var(--fg)',
                }}>
                  {r.title}
                </h3>
              </div>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                lineHeight: 1.6,
                color: 'var(--muted)',
              }}>
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
