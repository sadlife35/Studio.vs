import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

// Import images for the Album cover cards
import imgAbiSofa from '../assets/joshwa_actual_1.png';
import imgAetherfield from '../assets/aetherfield_hero.png';
import imgFlorishine from '../assets/florishine_hero.png';
import imgSartaj from '../assets/sartaj_hero.png';

const PROJECTS = [
  { id: 'abi-sofa', label: 'Abi Sofa Works', slug: 'automobile-glass-inventory', category: 'Web Design · E-Commerce', year: '2025', image: imgAbiSofa },
  { id: 'aetherfield', label: 'Aetherfield', slug: 'business-website', category: 'Web Design · Development', year: '2025', image: imgAetherfield },
  { id: 'florishine', label: 'Florishine Intl.', slug: 'florishine-international', category: 'Web Design · Development', year: '2026', image: imgFlorishine },
  { id: 'sartaj', label: 'Sartaj Glass Works', slug: 'sartaj-glass-works', category: 'Web Design · Development', year: '2026', image: imgSartaj },
];

const ProjectNetwork = ({ isOpen, onClose, onProjectClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Categories list for album filter tabs
  const albumCategories = ['All', 'Web Design', 'Development', 'E-Commerce'];

  // Filter projects for album grid
  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-lenis-prevent
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
          background: 'var(--bg)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {/* Top Header Controls */}
        <div style={{
          position: 'sticky',
          top: 0,
          padding: '20px clamp(24px, 5vw, 48px)',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--detail-bg)',
          backdropFilter: 'blur(16px)',
          zIndex: 10,
        }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              lineHeight: 1.1,
              color: 'var(--fg)',
            }}>
              Project <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Archive</span>
            </h2>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="hoverable"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fg)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--fg)';
              e.currentTarget.style.color = 'var(--bg)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--fg)';
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Area */}
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 48px)',
        }}>
          
          {/* Categories Tabs */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: 'clamp(40px, 6vw, 60px)',
            justifyContent: 'center',
          }}>
            {albumCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '100px',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? 'var(--fg)' : 'var(--border)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  background: selectedCategory === cat ? 'var(--fg)' : 'transparent',
                  color: selectedCategory === cat ? 'var(--bg)' : 'var(--muted)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={e => {
                  if (selectedCategory !== cat) {
                    e.currentTarget.style.borderColor = 'var(--fg)';
                    e.currentTarget.style.color = 'var(--fg)';
                  }
                }}
                onMouseLeave={e => {
                  if (selectedCategory !== cat) {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.color = 'var(--muted)';
                  }
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Album Cards Grid */}
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 'clamp(24px, 4vw, 40px)',
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  key={project.id}
                  onClick={() => {
                    onProjectClick(project.slug);
                    onClose();
                  }}
                  className="album-card hoverable"
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Image container */}
                  <div style={{
                    position: 'relative',
                    aspectRatio: '16/10',
                    overflow: 'hidden',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    marginBottom: '16px',
                    background: 'var(--surface)',
                  }}>
                    <motion.img
                      src={project.image}
                      alt={project.label}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(15,14,14,0.06)',
                      backdropFilter: 'blur(8px)',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}>
                      <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--muted)', letterSpacing: '0.04em' }}>
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Info labels */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.4rem',
                        fontWeight: 400,
                        fontStyle: 'italic',
                        color: 'var(--fg)',
                        marginBottom: '4px',
                      }}>
                        {project.label}
                      </h3>
                      <span style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '10px',
                        color: 'var(--muted)',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}>
                        {project.category}
                      </span>
                    </div>

                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--muted)',
                    }}>
                      <ExternalLink size={12} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectNetwork;
