import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  'Abi Sofa Works',
  'Aetherfield',
];

const ClientStrip = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 clamp(24px, 5vw, 48px)',
        paddingTop: 'clamp(40px, 5vw, 60px)',
        paddingBottom: 'clamp(40px, 5vw, 60px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 'clamp(24px, 4vw, 48px)',
      }}
    >
      <span style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '9px',
        fontWeight: 500,
        letterSpacing: '0.35em',
        textTransform: 'uppercase',
        color: 'var(--dim)',
        flexShrink: 0,
      }}>
        Trusted by
      </span>

      <div style={{
        width: '1px',
        height: '20px',
        background: 'var(--border)',
        flexShrink: 0,
      }} />

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(24px, 5vw, 56px)' }}>
        {clients.map((client, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: i * 0.1 + 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1rem, 2vw, 1.4rem)',
              fontStyle: 'italic',
              color: 'var(--dim)',
              letterSpacing: '-0.01em',
              transition: 'color 0.3s',
              cursor: 'default',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--dim)'}
          >
            {client}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default ClientStrip;
