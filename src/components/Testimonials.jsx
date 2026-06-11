import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "Studio.VS didn't just build us a website — they built us a competitive advantage. The attention to detail is unmatched.",
    name: 'James Whitfield',
    title: 'CEO, Aethel Timepieces',
  },
  {
    quote: "Our website transformed how customers find us. Inquiries went up 3x within the first month — it truly captures the quality of our craft.",
    name: 'Joshwa Abraham',
    title: 'Founder, Joshwa Abi Sofa Works',
  },
  {
    quote: "Working with them felt like having an in-house team. Strategic, fast, and obsessively detail-oriented.",
    name: 'Marcus Lund',
    title: 'Founder, Concrete + Form',
  },
];

const Testimonials = () => {
  return (
    <section className="section-pad" style={{ background: 'var(--surface)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '40px' }}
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
          }}>Client Voices</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 4vw, 4rem)',
            lineHeight: 1,
          }}>
            Trust{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>earned.</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1px',
          background: 'var(--border)',
        }}>
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              style={{
                background: 'var(--surface)',
                padding: 'clamp(24px, 3vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '200px',
              }}
            >
              {/* Quote mark */}
              <div>
                <span style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.5rem',
                  lineHeight: 1,
                  opacity: 0.12,
                  display: 'block',
                  marginBottom: '10px',
                }}>"</span>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '15px',
                  lineHeight: 1.8,
                  color: 'var(--muted)',
                }}>
                  {t.quote}
                </p>
              </div>

              {/* Author */}
              <div style={{ marginTop: '20px' }}>
                <div style={{
                  width: '24px',
                  height: '1px',
                  background: 'var(--border)',
                  marginBottom: '16px',
                }} />
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 500,
                  marginBottom: '4px',
                }}>{t.name}</div>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  color: 'var(--dim)',
                }}>{t.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
