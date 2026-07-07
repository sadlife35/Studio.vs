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

// Florishine International showcase images
import flori1 from '../assets/florishine_hero.png';
import flori2 from '../assets/florishine_products.png';
import flori3 from '../assets/florishine_story.png';
import flori4 from '../assets/florishine_workmanship.png';
import flori5 from '../assets/florishine_testimonials.png';
import flori6 from '../assets/florishine_presence.png';
import flori7 from '../assets/florishine_reachout.png';

// Sartaj Glass Works showcase images
import s1 from '../assets/sartaj_hero.png';
import s2 from '../assets/sartaj_craft.png';
import s3 from '../assets/sartaj_services.png';
import s4 from '../assets/sartaj_whyus.png';
import s5 from '../assets/sartaj_clients.png';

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
  'florishine-international': {
    title: 'Florishine International',
    subtitle: 'Global Leaders in Premium Leather Trade',
    category: 'Web Design & Development',
    role: 'Design & Development',
    year: '2026',
    duration: '1 Week',
    tech: ['HTML', 'CSS', 'JavaScript'],
    overview: 'A premium corporate website built for Florishine International Private Limited — a leather manufacturing and export company based in Pernambut, Tamil Nadu, connecting India\'s manufacturing strength with global demand for finished leather goods.',
    challenge: 'Florishine needed a professional digital presence that could communicate their manufacturing capabilities, showcase five distinct product lines, and build trust with international buyers across Italy, the UK, Nigeria, and domestic India.',
    solution: 'We designed and developed a polished, content-rich corporate site featuring immersive hero visuals, a detailed workmanship pipeline (Import → Grade → Cut → Stitch → Finish), product showcases with category filtering, and client testimonials — all built with clean HTML, CSS, and JavaScript for maximum performance.',
    results: [
      { metric: '5', label: 'Product Lines' },
      { metric: '4+', label: 'Export Markets' },
      { metric: '100%', label: 'Mobile Optimized' },
      { metric: '<1s', label: 'Load Time' },
    ],
    images: [
      { src: flori1, caption: 'Hero Section — Bold leather trade positioning with immersive warehouse imagery' },
      { src: flori4, caption: 'Workmanship — Five-stage process from European import to finished product' },
      { src: flori2, caption: 'Product Showcase — Industrial gloves, keychains, wallets and more' },
      { src: flori3, caption: 'Brand Story — Company heritage and global market positioning' },
      { src: flori6, caption: 'Global Presence — Two continents, one craft: Pernambut, India and Venice, Italy' },
      { src: flori5, caption: 'Client Voices — Testimonials from international partners and buyers' },
      { src: flori7, caption: 'Reach Out — Contact and inquiry section for global partnerships' },
    ],
  },
  'sartaj-glass-works': {
    title: 'Sartaj Glass Works',
    subtitle: 'Premium Automobile & Architectural Glass Solutions',
    category: 'Web Design & Development',
    role: 'Design & Development',
    year: '2026',
    duration: '2 Weeks',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    overview: 'A premium corporate portfolio and digital catalog for Sartaj Glass Works, illustrating industry-leading standards in automobile glass fabrication, tempered architectural glazing, and custom manufacturing pipelines.',
    challenge: 'Sartaj Glass Works needed a modern web showcase to present certified safety glass specifications, catalog inventories for regional distributor partnerships, and capture wholesale orders.',
    solution: 'We engineered a smooth, high-fidelity gallery layout with clean typography, detailed industrial process animations (Cutting → Grinding → Washing → Tempering → Safety Test), and custom RFQ dealer forms.',
    results: [
      { metric: '3.2x', label: 'Dealer Enquiries' },
      { metric: '150+', label: 'Glass Specs Cataloged' },
      { metric: '99', label: 'Performance Score' },
      { metric: 'Global', label: 'Standards Certified' },
    ],
    images: [
      { src: s1, caption: 'Home Hero — Bold glass trade positioning and manufacturing overheads' },
      { src: s2, caption: 'Fabrication Pipeline — Cutting, grinding, and tempering process details' },
      { src: s3, caption: 'Services Overview — Wholesale distribution logistics and customized supply support' },
      { src: s4, caption: 'Quality & Legacy — Why industry leaders choose Sartaj safety standards' },
      { src: s5, caption: 'Global Partners — OEM dealership map and verified client credentials' },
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
