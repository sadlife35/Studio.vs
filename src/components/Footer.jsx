import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 48px)',
      }}>
        {/* Big display statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          style={{
            borderBottom: '1px solid var(--border)',
            paddingBottom: 'clamp(48px, 6vw, 80px)',
            marginBottom: 'clamp(48px, 6vw, 80px)',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'relative' }}>
            <a
              href="#contact"
              className="hoverable"
              data-cursor="go"
              style={{
                display: 'block',
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(4rem, 13vw, 14rem)',
                lineHeight: 0.85,
                letterSpacing: '-0.03em',
                color: 'var(--fg)',
                transition: 'color 0.4s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--fg)'}
            >
              We build things<br />
              <span style={{ fontStyle: 'italic' }}>that last.</span>
            </a>

            {/* Rotating badge — absolute, top-right */}
            <a
              href="#contact"
              className="hoverable"
              data-cursor="go"
              style={{
                position: 'absolute',
                top: '50%',
                right: 0,
                transform: 'translateY(-50%)',
                width: 'clamp(110px, 11vw, 160px)',
                height: 'clamp(110px, 11vw, 160px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
              }}
            >
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                viewBox="0 0 100 100"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              >
                <path
                  id="footerCircle"
                  d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  fill="transparent"
                />
                <text style={{ fontFamily: 'var(--font-sans)', fontSize: '8px', letterSpacing: '3.2px', fill: 'var(--fg)', opacity: 0.7, fontWeight: 500 }}>
                  <textPath xlinkHref="#footerCircle" startOffset="0%">
                    START A PROJECT • STUDIO.VS • START A PROJECT •
                  </textPath>
                </text>
              </motion.svg>
              <motion.div
                whileHover={{ scale: 1.15 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <ArrowUpRight size={20} />
              </motion.div>
            </a>
          </div>
        </motion.div>

        {/* Top row */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '48px',
          marginBottom: '80px',
        }}>
          {/* Brand */}
          <div style={{ maxWidth: '300px' }}>
            <div style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              textTransform: 'lowercase',
              marginBottom: '16px',
            }}>
              studio<span style={{ opacity: 0.4 }}>.vs</span>
            </div>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              lineHeight: 1.7,
              color: 'var(--dim)',
            }}>
              A technology studio focused on building practical digital solutions for businesses. Custom software, websites, and AI automation.
            </p>
          </div>

          {/* Link columns */}
          <div style={{ display: 'flex', gap: 'clamp(40px, 6vw, 80px)' }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--dim)',
                marginBottom: '20px',
              }}>Pages</div>
              {[
                { label: 'What We Do', href: '#services' },
                        { label: 'Why Choose Us', href: '#why-choose-us' },
                { label: 'Featured Work', href: '#work' },
                { label: 'Process', href: '#process' },
                { label: 'About Us', href: '#about' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover-line hoverable"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--muted)',
                    marginBottom: '14px',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={e => e.target.style.color = 'var(--fg)'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--dim)',
                marginBottom: '20px',
              }}>Connect</div>
              {[
                { label: 'Instagram', url: '#' },
                { label: 'LinkedIn', url: '#' },
                { label: 'Dribbble', url: '#' },
                { label: 'Twitter / X', url: '#' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  className="hover-line hoverable"
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--muted)',
                    marginBottom: '14px',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={e => e.target.style.color = 'var(--fg)'}
                  onMouseLeave={e => e.target.style.color = 'var(--muted)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--dim)',
                marginBottom: '20px',
              }}>Inquiries</div>
              <a
                href="mailto:hello.studio.vs@gmail.com"
                className="hover-line hoverable"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  color: 'var(--muted)',
                  marginBottom: '14px',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--fg)'}
                onMouseLeave={e => e.target.style.color = 'var(--muted)'}
              >
                hello.studio.vs@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--dim)',
          }}>
            © {currentYear} Studio.VS — All rights reserved.
          </span>
          <a
            href="#"
            className="hoverable"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--dim)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--dim)'}
          >
            Back to top ↑
          </a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
