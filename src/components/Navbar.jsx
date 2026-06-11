import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import Magnetic from './Magnetic';

const navLinks = [
  { label: 'What We Do', href: '#services' },
  { label: 'Featured Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? '16px clamp(24px, 5vw, 48px)' : '28px clamp(24px, 5vw, 48px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Logo */}
        <a href="#" className="hoverable" style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '15px',
          fontWeight: 500,
          letterSpacing: '-0.03em',
          textTransform: 'lowercase',
        }}>
          studio<span style={{ opacity: 0.4 }}>.vs</span>
        </a>

        {/* Desktop Links */}
        <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
          {navLinks.map((link) => (
            <Magnetic key={link.label} range={35}>
              <a
                href={link.href}
                className="hover-line hoverable"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  transition: 'color 0.3s',
                  display: 'inline-block',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--fg)'}
                onMouseLeave={e => e.target.style.color = 'var(--muted)'}
              >
                {link.label}
              </a>
            </Magnetic>
          ))}
          <Magnetic range={45}>
            <a
              href="#contact"
              className="hoverable"
              style={{
                padding: '10px 28px',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--fg)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'inline-block',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'var(--fg)';
                e.target.style.color = 'var(--bg)';
                e.target.style.borderColor = 'var(--fg)';
              }}
              onMouseLeave={e => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'var(--fg)';
                e.target.style.borderColor = 'var(--border)';
              }}
            >
              Start a Project
            </a>
          </Magnetic>
          <Magnetic range={35}>
            <button
              onClick={toggleTheme}
              className="hoverable"
              data-cursor="go"
              aria-label="Toggle Theme"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8px',
                border: '1px solid var(--border)',
                borderRadius: '50%',
                color: 'var(--fg)',
                background: 'transparent',
                width: '36px',
                height: '36px',
                transition: 'all 0.3s',
              }}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </motion.div>
            </button>
          </Magnetic>
        </div>

        {/* Mobile Actions Container */}
        <div className="mobile-only" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              border: '1px solid var(--border)',
              borderRadius: '50%',
              color: 'var(--fg)',
              background: 'transparent',
              width: '32px',
              height: '32px',
            }}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </motion.div>
          </button>
          
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              padding: '8px',
              background: 'none',
              border: 'none',
            }}
          >
            <span style={{
              width: '24px', height: '1.5px', background: 'var(--fg)',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(45deg) translateY(6.5px)' : 'none',
            }} />
            <span style={{
              width: menuOpen ? 0 : '14px', height: '1.5px', background: 'var(--fg)',
              marginLeft: 'auto',
              transition: 'all 0.3s',
            }} />
            <span style={{
              width: '24px', height: '1.5px', background: 'var(--fg)',
              transition: 'all 0.3s',
              transform: menuOpen ? 'rotate(-45deg) translateY(-6.5px)' : 'none',
            }} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99,
              background: 'var(--bg)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '40px',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.5rem',
                  fontStyle: 'italic',
                  color: 'var(--fg)',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--fg)'}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
