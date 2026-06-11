import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  WebDesignVisual,
  BusinessSoftwareVisual,
  AIAutomationVisual,
} from './ServiceVisuals';

const services = [
  {
    num: '01',
    title: 'Web Design & Development',
    desc: 'Modern websites that convert visitors into customers.',
    tags: ['React', 'Next.js', 'SEO', 'Performance'],
  },
  {
    num: '02',
    title: 'Business Software',
    desc: 'Custom inventory management, CRM, and operational systems tailored to your workflow.',
    tags: ['Inventory', 'CRM', 'Dashboards', 'Workflow'],
  },
  {
    num: '03',
    title: 'AI Automation',
    desc: 'AI-powered solutions that reduce manual work and improve productivity.',
    tags: ['LLMs', 'Automations', 'APIs', 'Productivity'],
  },
];

const visualMap = {
  '01': WebDesignVisual,
  '02': BusinessSoftwareVisual,
  '03': AIAutomationVisual,
};

// Responsive slot: renders service visual on desktop, hides on mobile
const ServiceVisualSlot = ({ num }) => {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isDesktop) return null;

  const VisualComponent = visualMap[num];
  if (!VisualComponent) return null;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px',
      borderRadius: '8px',
      border: '1px solid var(--border)',
      background: 'rgba(15,14,14,0.01)',
      height: '110px',
    }}>
      <VisualComponent />
    </div>
  );
};

const Services = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });
  const headerY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section id="services" ref={sectionRef} className="section-pad">
      <style>{`
        .service-row {
          grid-template-columns: 60px 1fr 200px;
        }
        @media (max-width: 767px) {
          .service-row {
            grid-template-columns: 60px 1fr !important;
          }
        }
      `}</style>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '32px',
            marginBottom: '40px',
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
              }}>Expertise</span>
              <h2 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                lineHeight: 1,
              }}>
                What We{' '}
                <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Do</span>
              </h2>
            </div>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                lineHeight: 1.7,
                color: 'var(--muted)',
                maxWidth: '320px',
              }}>
                We help organizations modernize operations and stay competitive.
              </p>
          </div>
        </motion.div>

        {/* Service Rows */}
        <div style={{ borderTop: '1px solid var(--border)' }}>
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover="hover"
              transition={{ delay: idx * 0.08, duration: 0.8 }}
              viewport={{ once: true, margin: '-60px' }}
              className="hoverable service-row"
              style={{
                display: 'grid',
                gap: 'clamp(16px, 3vw, 40px)',
                alignItems: 'center',
                padding: 'clamp(18px, 2.5vw, 30px) 0',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'background 0.5s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Number */}
              <span style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                color: 'var(--dim)',
                paddingTop: '8px',
              }}>
                {service.num}
              </span>

              {/* Content */}
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
                  marginBottom: '12px',
                  transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}>
                  {service.title}
                  <motion.span
                    variants={{
                      hover: { rotate: 45, color: 'var(--accent)', x: 4 }
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{ color: 'var(--dim)', display: 'inline-flex', alignItems: 'center' }}
                  >
                    <ArrowUpRight size={24} />
                  </motion.span>
                </h3>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  lineHeight: 1.7,
                  color: 'var(--muted)',
                  maxWidth: '480px',
                  marginBottom: '16px',
                }}>
                  {service.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {service.tags.map((tag) => (
                    <span key={tag} style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '9px',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      padding: '5px 14px',
                      border: '1px solid var(--border)',
                      borderRadius: '100px',
                      color: 'var(--dim)',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Service Visual */}
              <ServiceVisualSlot num={service.num} />
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default Services;
