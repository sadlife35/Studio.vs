import React from 'react';

const items = [
  'Studio.VS', 'Web Design', 'Custom Software', 'AI Automation',
  'Studio.VS', 'Web Design', 'Custom Software', 'AI Automation',
  'Studio.VS', 'Web Design', 'Custom Software', 'AI Automation',
  'Studio.VS', 'Web Design', 'Custom Software', 'AI Automation',
];

const MarqueeStrip = ({ reverse = false }) => {
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      overflow: 'hidden',
      padding: '14px 0',
      background: 'var(--bg)',
    }}>
      <div
        className="marquee-track"
        style={{
          display: 'flex',
          gap: '0',
          animationDuration: '28s',
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {items.map((item, i) => (
          <span key={i} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '24px',
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: 'var(--dim)',
            whiteSpace: 'nowrap',
            paddingRight: '48px',
          }}>
            {item}
            <span style={{
              width: '4px',
              height: '4px',
              borderRadius: '50%',
              background: 'var(--accent)',
              display: 'inline-block',
              flexShrink: 0,
            }} />
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;
