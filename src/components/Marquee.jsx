import React from 'react';

const words = [
  'Design', 'Development', 'Strategy', 'Identity', 
  'Motion', 'Experience', 'Architecture', 'Systems',
  'Design', 'Development', 'Strategy', 'Identity',
  'Motion', 'Experience', 'Architecture', 'Systems',
];

const Marquee = ({ reverse = false }) => {
  return (
    <div style={{
      overflow: 'hidden',
      padding: 'clamp(20px, 3vw, 40px) 0',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div
        className="marquee-track"
        style={{
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {words.map((word, idx) => (
          <span key={idx} className="marquee-item">
            {word}
            <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
