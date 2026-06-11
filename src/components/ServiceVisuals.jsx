import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const VisualWrapper = ({ children }) => (
  <div style={{
    width: '200px',
    height: '110px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
  }}>
    {children}
  </div>
);

// ─── 1. Web Design — Lighthouse Score ───────────────────────────────
export const WebDesignVisual = () => {
  const [score, setScore] = useState(0);

  useEffect(() => {
    let current = 0;
    const target = 98;
    const timer = setInterval(() => {
      current += 2;
      if (current >= target) { setScore(target); clearInterval(timer); }
      else setScore(current);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <VisualWrapper>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '0 12px' }}>
        {/* Gauge */}
        <div style={{ position: 'relative', width: '64px', height: '64px', flexShrink: 0 }}>
          <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="32" cy="32" r={radius} fill="none" stroke="rgba(var(--grid-line),0.08)" strokeWidth="4" />
            <circle
              cx="32" cy="32" r={radius} fill="none"
              stroke="#4ade80" strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.1s linear' }}
            />
          </svg>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600,
            color: 'var(--fg)',
          }}>{score}</div>
        </div>
        {/* Labels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { label: 'Performance', color: '#4ade80' },
            { label: 'SEO', color: '#4ade80' },
            { label: 'Accessibility', color: '#facc15' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: item.color, flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '8px', letterSpacing: '0.05em', color: 'rgba(var(--grid-line),0.5)', textTransform: 'uppercase' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      <span style={{ position: 'absolute', bottom: '7px', right: '10px', fontFamily: 'var(--font-sans)', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--grid-line),0.25)' }}>
        lighthouse
      </span>
    </VisualWrapper>
  );
};

// ─── 2. Business Software — Live Dashboard Bars ──────────────────────
const bars = [
  { label: 'Jan', value: 40 },
  { label: 'Feb', value: 65 },
  { label: 'Mar', value: 52 },
  { label: 'Apr', value: 78 },
  { label: 'May', value: 91 },
  { label: 'Jun', value: 84 },
];

export const BusinessSoftwareVisual = () => {
  const [active, setActive] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % bars.length);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <VisualWrapper>
      <div style={{ width: '100%', padding: '10px 14px 8px' }}>
        {/* Mini header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--grid-line),0.35)' }}>Revenue</span>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '8px', fontWeight: 600, color: '#4ade80' }}>↑ 2.5×</span>
        </div>
        {/* Bars */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', height: '52px' }}>
          {bars.map((bar, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', height: '100%', justifyContent: 'flex-end' }}>
              <motion.div
                animate={{ height: `${bar.value}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '100%',
                  borderRadius: '2px 2px 0 0',
                  background: i === active ? 'var(--accent)' : 'rgba(var(--grid-line),0.12)',
                  transition: 'background 0.4s',
                  minHeight: '4px',
                }}
              />
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '6px', color: 'rgba(var(--grid-line),0.3)', letterSpacing: '0.05em' }}>{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </VisualWrapper>
  );
};

// ─── 3. AI Automation — Workflow nodes ──────────────────────────────
const nodes = [
  { label: 'Input', x: 14, y: 50 },
  { label: 'AI', x: 50, y: 50 },
  { label: 'Out', x: 86, y: 50 },
];

export const AIAutomationVisual = () => {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulse(prev => (prev + 1) % 3);
    }, 900);
    return () => clearInterval(timer);
  }, []);

  return (
    <VisualWrapper>
      <svg width="200" height="110" viewBox="0 0 200 110" style={{ position: 'absolute', inset: 0 }}>
        {/* Connecting lines */}
        <line x1="38" y1="55" x2="84" y2="55" stroke="rgba(var(--grid-line),0.12)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="116" y1="55" x2="158" y2="55" stroke="rgba(var(--grid-line),0.12)" strokeWidth="1" strokeDasharray="3 3" />

        {/* Animated dot on line 1 */}
        <motion.circle
          cx="0" cy="55" r="2.5"
          fill="var(--accent)"
          animate={{ cx: pulse === 0 ? [38, 84] : pulse === 1 ? [84, 116] : [116, 158] }}
          transition={{ duration: 0.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.8 }}
        />
      </svg>

      {/* Nodes */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 14px' }}>
        {nodes.map((node, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <motion.div
              animate={{ boxShadow: pulse === i ? '0 0 0 4px rgba(184,90,56,0.2)' : '0 0 0 0px rgba(184,90,56,0)' }}
              transition={{ duration: 0.4 }}
              style={{
                width: i === 1 ? '32px' : '26px',
                height: i === 1 ? '32px' : '26px',
                borderRadius: i === 1 ? '8px' : '50%',
                background: i === 1 ? 'var(--accent)' : 'var(--surface)',
                border: `1px solid ${i === 1 ? 'var(--accent)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              {i === 1 && <span style={{ fontSize: '9px', color: '#fff', fontWeight: 700, fontFamily: 'var(--font-sans)' }}>AI</span>}
            </motion.div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--grid-line),0.35)' }}>{node.label}</span>
          </div>
        ))}
      </div>

      <span style={{ position: 'absolute', bottom: '7px', right: '10px', fontFamily: 'var(--font-sans)', fontSize: '7px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--grid-line),0.2)' }}>
        automation
      </span>
    </VisualWrapper>
  );
};
