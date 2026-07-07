import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import AnimatedBackground from './components/AnimatedBackground';
import Testimonials from './components/Testimonials';
import MarqueeStrip from './components/MarqueeStrip';
import ProjectNetwork from './components/ProjectNetwork';


function App() {
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [cursorText, setCursorText] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [isNetworkOpen, setIsNetworkOpen] = useState(false);
  const lenisRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    // Simulate load
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setLoading(false), 600);
      }
      setLoadProgress(Math.min(100, Math.floor(progress)));
    }, 200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (loading) return;

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Hover detection
    const onOver = (e) => {
      setIsHovering(true);
      const text = e.currentTarget.getAttribute('data-cursor');
      if (text) setCursorText(text);
    };
    const onOut = () => {
      setIsHovering(false);
      setCursorText('');
    };
    const addHover = () => {
      document.querySelectorAll('a, button, .hoverable, .img-reveal').forEach(el => {
        el.addEventListener('mouseenter', onOver);
        el.addEventListener('mouseleave', onOut);
      });
    };
    addHover();
    const observer = new MutationObserver(addHover);
    observer.observe(document.body, { childList: true, subtree: true });

    // Smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loading]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeProject || isNetworkOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeProject, isNetworkOpen]);

  return (
    <>
      {/* ── Page Loader ── */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="page-loader"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ textAlign: 'center' }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="loader-text"
                style={{ marginBottom: '24px' }}
              >
                studio.vs
              </motion.div>
              <div style={{ 
                width: '120px', 
                height: '1px', 
                background: 'rgba(15,14,14,0.1)',
                margin: '0 auto',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <motion.div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    height: '100%',
                    background: 'var(--fg)',
                    width: `${loadProgress}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <div style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                letterSpacing: '0.3em',
                color: 'rgba(15,14,14,0.35)',
                marginTop: '16px',
              }}>
                {loadProgress}%
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <div className="noise-overlay" />
          <AnimatedBackground />
          <motion.div
            className={`cursor-outer ${isHovering ? 'hovering' : ''}`}
            style={{
              x: cursorX,
              y: cursorY,
              translateX: '-50%',
              translateY: '-50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <AnimatePresence>
              {cursorText && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '8px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--fg)',
                    pointerEvents: 'none',
                  }}
                >
                  {cursorText}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
          <motion.div
            className="cursor-dot"
            style={{
              x: cursorX,
              y: cursorY,
              translateX: '-50%',
              translateY: '-50%',
            }}
          />

          {/* ── Scroll Progress ── */}
          <motion.div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              height: '2px',
              background: 'var(--accent)',
              transformOrigin: 'left',
              zIndex: 10000,
              scaleX: smoothProgress,
              opacity: 0.9,
            }}
          />

          <Navbar />

          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Hero />
            <Services />
            <MarqueeStrip />
            <WhyChooseUs />
            <Portfolio onProjectClick={setActiveProject} onExploreNetwork={() => setIsNetworkOpen(true)} />
            <Testimonials />
            <MarqueeStrip reverse />
            <Process />
            <AboutUs />
            <Contact />
          </motion.main>

          <Footer />
        </>
      )}

      {/* ── Project Detail Overlay ── */}
      <AnimatePresence>
        {activeProject && (
          <ProjectDetail 
            projectId={activeProject} 
            onClose={() => setActiveProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* ── Project Network Overlay ── */}
      <ProjectNetwork 
        isOpen={isNetworkOpen} 
        onClose={() => setIsNetworkOpen(false)} 
        onProjectClick={setActiveProject} 
      />
    </>
  );
}

export default App;
