import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import tharunImg from '../assets/tharun_portrait.png';
import zuhaibImg from '../assets/zuhaib_portrait.png';

const CountUp = ({ target, suffix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const steps = 60;
    const increment = target / steps;
    const interval = (duration * 1000) / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutUs = () => {
  return (
    <section id="about" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '60px' }}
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
            Who We Are
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            lineHeight: 1,
          }}>
            About <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Us</span>
          </h2>
        </motion.div>

        {/* 2-Column Split Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'clamp(40px, 8vw, 100px)',
          alignItems: 'start',
        }}>
          {/* Left Column: Copywriting */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
          >
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              lineHeight: 1.3,
              color: 'var(--fg)',
            }}>
              We are a technology studio focused on building practical digital solutions for businesses.
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '15px',
              lineHeight: 1.8,
              color: 'var(--muted)',
            }}>
              From professional websites to business software and AI-powered systems, we help organizations modernize operations and stay competitive in a rapidly changing world.
            </p>

            {/* Studio Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginTop: '24px',
              borderTop: '1px solid var(--border)',
              paddingTop: '28px',
            }}>
              {[
                { metric: 100, suffix: '%', label: 'Code Ownership' },
                { metric: 10, suffix: '+', label: 'Projects Shipped' },
                { metric: 24, suffix: 'hr', label: 'Response Time' },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                    lineHeight: 1.1,
                    color: 'var(--fg)',
                    marginBottom: '6px',
                  }}>
                    <CountUp target={stat.metric} suffix={stat.suffix} />
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '10px',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    lineHeight: 1.3,
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Portraits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '20px',
              alignItems: 'start',
            }}
          >
            {/* Tharun */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div 
                className="img-reveal hoverable"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3/4',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  overflow: 'hidden',
                  borderRadius: '4px',
                }}
              >
                <img
                  src={tharunImg}
                  alt="Tharun S"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 1.2s var(--ease-out-expo)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400 }}>Tharun S</h4>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>Creative Director</span>
              </div>
            </div>

            {/* Zuhaib */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '60px' }}>
              <div 
                className="img-reveal hoverable"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3/4',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  overflow: 'hidden',
                  borderRadius: '4px',
                }}
              >
                <img
                  src={zuhaibImg}
                  alt="Zuhaib Adnaan"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 1.2s var(--ease-out-expo)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 400 }}>Zuhaib Adnaan</h4>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>Tech Lead</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
