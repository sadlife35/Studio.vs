import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';

// Joshwa Sofa showcase images (Actual screenshots)
import j1 from '../assets/joshwa_actual_1.png';
import j2 from '../assets/joshwa_actual_2.png';
import j3 from '../assets/joshwa_actual_3.png';
import j4 from '../assets/joshwa_actual_4.png';
import j5 from '../assets/joshwa_actual_5.png';
import j6 from '../assets/joshwa_actual_6.png';
import j7 from '../assets/joshwa_actual_7.png';
import j8 from '../assets/joshwa_actual_8.png';
import j9 from '../assets/joshwa_actual_9.png';
import j10 from '../assets/joshwa_actual_10.png';
import j11 from '../assets/joshwa_actual_11.png';

// Aetherfield showcase images
import aeth1 from '../assets/aetherfield_hero.png';
import aeth2 from '../assets/aetherfield_overview.png';
import aeth3 from '../assets/aetherfield_stats.png';
import aeth4 from '../assets/aetherfield_mobile.png';
import aeth5 from '../assets/aetherfield_interface.png';
import aeth6 from '../assets/aetherfield_footer.png';
import project3 from '../assets/project2.png';

// Project data with detail info
const projectDetails = {
  'automobile-glass-inventory': {
    title: 'Abi Sofa Works',
    subtitle: 'Bespoke Sofa Restoration & Premium Re-Upholstery',
    category: 'Web Design & E-Commerce',
    role: 'Design & Development',
    year: '2025',
    duration: '3 Weeks',
    tech: ['React', 'Node.js', 'Framer Motion', 'Tailwind CSS'],
    overview: 'A custom high-performance digital showroom and e-commerce platform built to showcase catalog comfort collections and capture custom booking inquiries.',
    challenge: 'The brand needed an elegant editorial website that communicates premium artisan craftsmanship, handles fabric catalog filters, and lets customers request custom re-upholstery quotes.',
    solution: 'We engineered a bespoke React catalog storefront with smooth gallery slides, responsive product grids, and instant quotation integrations.',
    results: [
      { metric: '2.5x', label: 'More Bookings' },
      { metric: '100%', label: 'Visibility' },
      { metric: '98', label: 'Lighthouse Score' },
      { metric: 'Responsive', label: 'Layout' },
    ],
    images: [
      { src: j1, caption: 'Home Hero — Bold comfort presentation' },
      { src: j2, caption: 'Showroom Grid — Material collection selector' },
      { src: j3, caption: 'Product Details — In-depth look at comfort parameters' },
      { src: j4, caption: 'Contact Inquiry — Multi-step upholstery quote calculator' },
      { src: j5, caption: 'Artisan Overview — Craftsmanship storytelling and details' },
      { src: j6, caption: 'About Section — Workshop heritage and story' },
      { src: j7, caption: 'Mobile Showcase — Responsive comfort browser' },
      { src: j8, caption: 'Service Steps — Discovery, customization, and final delivery' },
      { src: j9, caption: 'Customer Feedback — Verified comfort testimonies' },
      { src: j10, caption: 'Catalog Grid — Direct filter and search panels' },
      { src: j11, caption: 'Footer Section — Clean typography and navigation anchors' },
    ],
  },
  'business-website': {
    title: 'Aetherfield',
    subtitle: 'Corporate Web Presence & Inbound Lead Generation',
    category: 'Web Design & Dev',
    role: 'Design & Development',
    year: '2025',
    duration: '2 Weeks',
    tech: ['React', 'Next.js', 'Framer Motion', 'Tailwind CSS', 'SEO'],
    overview: 'A high-performance corporate web presence designed to elevate brand authority, showcase core capabilities, and generate consistent business leads.',
    challenge: 'The company lacked a modern digital front door, resulting in poor search engine visibility and missed inbound business opportunities.',
    solution: 'We designed and developed a high-performance corporate site built on Next.js, featuring smooth fluid animations, structured capability grids, and conversion-optimized forms.',
    results: [
      { metric: '2.4x', label: 'More Leads' },
      { metric: '98%', label: 'Lighthouse Score' },
      { metric: 'Top 3', label: 'SEO Rankings' },
      { metric: '100%', label: 'Mobile Optimized' },
    ],
    images: [
      { src: aeth1, caption: 'Hero Section — Bold typography and brand positioning' },
      { src: aeth2, caption: 'Features Grid — Highlighting capabilities clearly' },
      { src: aeth3, caption: 'Stats Callout — Reinforcing brand authority' },
      { src: aeth4, caption: 'Mobile View — Pixel-perfect on all screen sizes' },
      { src: aeth5, caption: 'Interactive Demos — Showcasing complex solutions simply' },
      { src: aeth6, caption: 'Footer Section — Clean navigation columns and copyright details' },
    ],
  },
};

const ProjectDetail = ({ projectId, onClose }) => {
  const project = projectDetails[projectId];
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    // Lock body scroll when detail is open
    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => { 
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxImage, onClose]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      data-lenis-prevent
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'var(--bg)',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Top Bar */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px clamp(24px, 5vw, 48px)',
          background: 'var(--detail-bg)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <button
          onClick={onClose}
          className="hoverable"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            transition: 'color 0.3s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
        >
          <ArrowLeft size={16} />
          Back to Archive
        </button>
        <span style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--dim)',
        }}>
          Case Study
        </span>
      </motion.div>

      {/* Hero */}
      <div style={{
        padding: 'clamp(80px, 12vw, 160px) clamp(24px, 5vw, 48px) clamp(60px, 8vw, 100px)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            display: 'block',
            marginBottom: '20px',
          }}>{project.category} — {project.year}</span>

          <h1 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            lineHeight: 1,
            marginBottom: '16px',
          }}>
            {project.title}
          </h1>
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)',
            fontStyle: 'italic',
            opacity: 0.3,
            marginBottom: '48px',
          }}>
            {project.subtitle}
          </p>

          {/* Meta grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1px',
            background: 'var(--border)',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
          }}>
            {[
              { label: 'Role', value: project.role },
              { label: 'Duration', value: project.duration },
              { label: 'Year', value: project.year },
              { label: 'Category', value: project.category },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'var(--bg)',
                padding: '24px',
              }}>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--dim)',
                  marginBottom: '8px',
                }}>{item.label}</div>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 500,
                }}>{item.value}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Overview */}
      <div style={{
        padding: '0 clamp(24px, 5vw, 48px) clamp(60px, 8vw, 100px)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(40px, 6vw, 80px)',
            marginBottom: '80px',
          }}
        >
          <div>
            <h3 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--dim)',
              marginBottom: '16px',
            }}>The Challenge</h3>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--muted)',
            }}>{project.challenge}</p>
          </div>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--dim)',
              marginBottom: '16px',
            }}>The Solution</h3>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--muted)',
            }}>{project.solution}</p>
          </div>
        </motion.div>

        {/* Tech tags */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '80px',
        }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '9px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '6px 16px',
              border: '1px solid var(--border)',
              borderRadius: '100px',
              color: 'var(--dim)',
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Image Gallery */}
      <div style={{
        padding: '0 clamp(24px, 5vw, 48px)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '24px' }}
        >
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
          }}>Visual Showcase</span>
        </motion.div>
        <div style={{ width: '100%', height: '1px', background: 'var(--border)', marginBottom: '48px' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {project.images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true, margin: '-80px' }}
            >
              <div 
                className="img-reveal hoverable" 
                onClick={() => setLightboxImage(img)}
                data-cursor="zoom"
                style={{
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                  cursor: 'zoom-in',
                }}
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                  }}
                />
              </div>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '12px',
                color: 'var(--dim)',
                marginTop: '16px',
                paddingLeft: '4px',
              }}>
                <span style={{ color: 'var(--muted)' }}>0{idx + 1}</span>
                {' — '}
                {img.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Results */}
      <div style={{
        padding: 'clamp(80px, 12vw, 140px) clamp(24px, 5vw, 48px)',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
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
          }}>Results</span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            lineHeight: 1.1,
            marginBottom: '48px',
            maxWidth: '600px',
          }}>
            The numbers{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>speak.</span>
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1px',
            background: 'var(--border)',
            border: '1px solid var(--border)',
          }}>
            {project.results.map((r, i) => (
              <div key={i} style={{
                background: 'var(--bg)',
                padding: 'clamp(28px, 4vw, 48px)',
                textAlign: 'center',
              }}>
                <div className="stat-number" style={{ marginBottom: '8px' }}>{r.metric}</div>
                <div className="stat-label">{r.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <div style={{
        padding: '0 clamp(24px, 5vw, 48px) clamp(80px, 12vw, 140px)',
        maxWidth: '1400px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div style={{ width: '100%', height: '1px', background: 'var(--border)', marginBottom: '60px' }} />
        <button
          onClick={onClose}
          className="hoverable"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 40px',
            border: '1px solid var(--border)',
            borderRadius: '100px',
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            color: 'var(--fg)',
            background: 'transparent',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--fg)';
            e.currentTarget.style.color = 'var(--bg)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--fg)';
            e.currentTarget.style.borderColor = 'var(--border)';
          }}
        >
          <ArrowLeft size={14} />
          Back to All Projects
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 300,
              background: 'rgba(15,14,14,0.92)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              cursor: 'zoom-out',
            }}
          >
            {/* Close instruction */}
            <div style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255, 255, 255, 0.5)',
            }}>
              Click anywhere to close
            </div>

            <motion.img
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              style={{
                maxWidth: '90%',
                maxHeight: '80vh',
                objectFit: 'contain',
                borderRadius: '4px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              }}
            />
            
            {lightboxImage.caption && (
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                color: '#fff',
                marginTop: '20px',
                textAlign: 'center',
                maxWidth: '600px',
                lineHeight: 1.5,
                opacity: 0.8,
              }}>
                {lightboxImage.caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectDetail;
