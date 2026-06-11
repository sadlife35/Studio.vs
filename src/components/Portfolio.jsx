import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';
import project2 from '../assets/joshwa_actual_1.png';
import project1 from '../assets/aetherfield_hero.png';
import project3 from '../assets/project2.png';

const projects = [
  {
    title: 'Abi Sofa Works',
    category: 'Web Design, E-Commerce, Brand Identity',
    image: project2,
    slug: 'automobile-glass-inventory',
  },
  {
    title: 'Aetherfield',
    category: 'Web Design, Development, SEO Optimization',
    image: project1,
    slug: 'business-website',
  },
];

const Portfolio = ({ onProjectClick }) => {
  return (
    <section id="work" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative' }}>
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '48px',
          }}
        >
          <div>
            <span style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              display: 'block',
              marginBottom: '16px',
            }}>Selected Projects</span>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.5rem, 6vw, 6rem)',
              lineHeight: 1,
              color: 'var(--fg)',
            }}>
              Featured <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Work</span>
            </h2>
          </div>
        </motion.div>


        <style>{`
          .portfolio-grid { display: grid; grid-template-columns: 3fr 2fr; gap: clamp(24px, 4vw, 48px); align-items: start; }
          @media (max-width: 767px) { .portfolio-grid { grid-template-columns: 1fr; } .portfolio-offset { margin-top: 0 !important; } }
        `}</style>

        <div className="portfolio-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.12, duration: 0.8 }}
              viewport={{ once: true }}
              onClick={() => project.slug && onProjectClick && onProjectClick(project.slug)}
              className={`hoverable ${idx === 1 ? 'portfolio-offset' : ''}`}
              data-cursor="view"
              style={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                marginTop: idx === 1 ? '80px' : '0',
              }}
            >
              <TiltCard style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <div
                  className="img-reveal"
                  style={{
                    aspectRatio: idx === 0 ? '16/10' : '4/3',
                    marginBottom: '16px',
                    borderRadius: '4px',
                    border: '1px solid var(--border)',
                    background: 'var(--surface)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.querySelector('img').style.transform = 'scale(1.04)';
                    e.currentTarget.querySelector('.card-overlay').style.opacity = '1';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                    e.currentTarget.querySelector('.card-overlay').style.opacity = '0';
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <div className="card-overlay" style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(15,14,14,0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '10px',
                      fontWeight: 600,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: '#fff',
                      padding: '12px 28px',
                      border: '1px solid rgba(255,255,255,0.4)',
                      borderRadius: '100px',
                    }}>View Case Study →</span>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '18px', fontWeight: 500, color: 'var(--fg)', lineHeight: 1.3 }}>
                      {project.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--muted)', lineHeight: 1.4 }}>
                      {project.category}
                    </p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', color: 'var(--dim)', letterSpacing: '0.1em', paddingTop: '4px', flexShrink: 0 }}>
                    0{idx + 1}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
