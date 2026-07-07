import React from 'react';
import { motion } from 'framer-motion';

import florishineCard from '../assets/florishine_card.png';
import sartajCard from '../assets/sartaj_Card.png';
import soleaHero from '../assets/Solea.png';
import foundryStudioHero from '../assets/foundry_642x401.png';

const projects = [
  {
    title: 'Florishine International',
    category: 'Leather Manufacturing & Export',
    tags: ['Web Design', 'Development'],
    image: florishineCard,
    slug: 'florishine-international',
    url: 'https://florishineinternational.com',
  },
  {
    title: 'Sartaj Glass Works',
    category: 'Safety Glass Manufacturing',
    tags: ['Web Design', 'Development'],
    image: sartajCard,
    slug: 'sartaj-glass-works',
    url: 'https://sartajglassworks.com',
  },
  {
    title: 'Solea',
    category: 'Skincare & Wellness',
    tags: ['Web Design', 'Development'],
    image: soleaHero,
    slug: 'solea',
    url: 'https://solea-five.vercel.app/',
  },
  {
    title: 'Foundry Studio',
    category: "A cinematic production studio crafting visual experiences for the world's most ambitious brands.",
    tags: ['Web Design', 'Development'],
    image: foundryStudioHero,
    slug: 'foundry-studio',
    url: 'https://foundry-studio-sand.vercel.app/',
  },
];


/* ═══════════════════════════════════════════════
   ProjectCard — grid preview card
   ═══════════════════════════════════════════════ */
const ProjectCard = ({ project, index, onProjectClick }) => {
  const onArrowClick = (e) => {
    e.stopPropagation();
    if (project.url) {
      window.open(project.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      className="pc-card hoverable"
      data-cursor="view"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onProjectClick && onProjectClick(project.slug)}
    >
      <div className="pc-frame">
        <img
          src={project.image}
          alt={project.title}
          className="pc-frame__img"
        />
        <button
          className="pc-frame__arrow hoverable"
          onClick={onArrowClick}
          aria-label={`Visit ${project.title}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 17L17 7M17 7H7M17 7V17"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="pc-meta">
        <div className="pc-meta__text">
          <h3 className="pc-title">{project.title}</h3>
          <p className="pc-category">{project.category}</p>
        </div>
        <div className="pc-tags">
          {project.tags.map((t) => (
            <span key={t} className="pc-tag">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};


/* ═══════════════════════════════════════════════
   Portfolio — Full Section
   ═══════════════════════════════════════════════ */
const Portfolio = ({ onProjectClick, onExploreNetwork }) => {
  const N = projects.length;

  return (
    <>
      {/* ═══ Section Header ═══ */}
      <section
        id="work"
        style={{
          background: 'var(--bg)',
          padding: 'clamp(100px, 12vw, 160px) clamp(24px, 5vw, 48px) clamp(30px, 4vw, 50px)',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '16px',
            }}>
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
                }}>
                  Selected Projects
                </span>
                <h2 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                  lineHeight: 1,
                  color: 'var(--fg)',
                }}>
                  Featured Work
                </h2>
              </div>
              <span style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(3rem, 6vw, 6rem)',
                fontStyle: 'italic',
                lineHeight: 1,
                color: 'var(--fg)',
                opacity: 0.08,
                letterSpacing: '-0.03em',
              }}>
                (0{N})
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ Project Grid ═══ */}
      <section style={{
        background: 'var(--bg)',
        padding: '0 clamp(24px, 5vw, 48px) clamp(100px, 12vw, 160px)',
      }}>
        <div className="pc-grid" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug || i}
              project={p}
              index={i}
              onProjectClick={onProjectClick}
            />
          ))}
        </div>
      </section>

      {/* ═══ Archive Banner ═══ */}
      <section style={{
        background: 'var(--bg)',
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 clamp(24px, 5vw, 48px)',
        }}>
          <div
            onClick={onExploreNetwork}
            className="hoverable archive-trigger-banner"
            style={{
              borderTop: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
              padding: 'clamp(60px, 8vw, 100px) 0',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--muted)',
              }}>
                Curated Index
              </span>
              <h2 className="archive-title" style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 4.5rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: 'var(--fg)',
                transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}>
                Explore the Full <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Archive</span>
              </h2>
              <div
                className="archive-arrow-text"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  transition: 'color 0.4s',
                }}
              >
                <span>View All Projects</span>
                <svg
                  width="12" height="12" viewBox="0 0 14 14" fill="none"
                  className="archive-arrow"
                  style={{ transition: 'transform 0.4s' }}
                >
                  <path
                    d="M1 7h12M8 2l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="desktop-only"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(5rem, 12vw, 13rem)',
                fontStyle: 'italic',
                lineHeight: 1,
                color: 'var(--fg)',
                opacity: 0.05,
                letterSpacing: '-0.04em',
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              0{N}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ CSS Styles ═══ */}
      <style>{`
        /* ── Project Grid ── */
        .pc-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(32px, 4vw, 56px);
        }

        .pc-card {
          cursor: pointer;
        }

        .pc-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 16px;
          overflow: hidden;
          background: #111;
          box-shadow:
            0 20px 60px rgba(0,0,0,0.12),
            0 4px 20px rgba(0,0,0,0.06);
        }

        .pc-frame__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .pc-card:hover .pc-frame__img {
          transform: scale(1.05);
        }

        .pc-frame__arrow {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25);
          background: rgba(0,0,0,0.35);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transform: translate(-6px, 6px);
          transition: opacity 0.35s ease, transform 0.35s ease, background 0.35s ease;
        }

        .pc-card:hover .pc-frame__arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .pc-frame__arrow:hover {
          background: rgba(0,0,0,0.55);
        }

        .pc-meta {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-top: 22px;
        }

        .pc-meta__text {
          max-width: 70%;
        }

        .pc-title {
          font-family: var(--font-serif);
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          font-weight: 400;
          color: var(--fg);
          line-height: 1.2;
          margin-bottom: 6px;
        }

        .pc-category {
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 300;
          color: var(--muted);
          line-height: 1.5;
        }

        .pc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
        }

        .pc-tag {
          font-family: var(--font-sans);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 6px 14px;
          border: 1px solid var(--border);
          border-radius: 100px;
          color: var(--muted);
          white-space: nowrap;
        }

        /* ── Archive Banner ── */
        .archive-trigger-banner {
          transition: background 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .archive-trigger-banner:hover {
          background: rgba(15,14,14, 0.015);
        }
        .archive-trigger-banner:hover .archive-title {
          transform: translateX(6px);
        }
        .archive-trigger-banner:hover .archive-arrow-text {
          color: var(--fg) !important;
        }
        .archive-trigger-banner:hover .archive-arrow {
          transform: translateX(6px) !important;
        }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .pc-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .pc-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .pc-meta__text {
            max-width: 100%;
          }
          .pc-tags {
            justify-content: flex-start;
          }
        }
      `}</style>
    </>
  );
};

export default Portfolio;
