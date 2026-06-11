import { motion } from 'framer-motion';
import { Mail, ArrowUpRight } from 'lucide-react';
import tharunImg from '../assets/tharun_portrait.png';
import zuhaibImg from '../assets/zuhaib_portrait.png';

const Github = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const teamMembers = [
  {
    name: 'Tharun S',
    role: 'Co-Founder & Tech Lead',
    bio: 'Specializing in frontend architecture, creative engineering, and crafting seamless interactive digital experiences.',
    socials: [
      { icon: Github, url: 'https://github.com', label: 'GitHub' },
      { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
      { icon: Mail, url: 'mailto:tharun@studio.vs', label: 'Email' }
    ],
    initials: 'TS',
    image: tharunImg
  },
  {
    name: 'Zuhaib adnaan',
    role: 'Co-Founder & Creative Director',
    bio: 'Focused on visual identity, sleek UI design systems, and pushing the boundaries of digital layouts.',
    socials: [
      { icon: Github, url: 'https://github.com', label: 'GitHub' },
      { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
      { icon: Mail, url: 'mailto:zuhaib@studio.vs', label: 'Email' }
    ],
    initials: 'ZA',
    image: zuhaibImg
  }
];

const Team = () => {
  return (
    <section id="team" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{ marginBottom: '80px', textAlign: 'center' }}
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
            The Creators
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            lineHeight: 1,
          }}>
            Behind{' '}
            <span style={{ fontStyle: 'italic', opacity: 0.25 }}>the studio.</span>
          </h2>
        </motion.div>

        {/* Team Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 360px))',
          gap: 'clamp(40px, 6vw, 80px)',
          justifyContent: 'center',
        }}>
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              {/* Image Frame */}
              <div 
                className="img-reveal hoverable"
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '3/4',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '4px',
                }}
              >
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 1.2s var(--ease-out-expo)',
                    }}
                    onMouseEnter={e => {
                      e.target.style.transform = 'scale(1.06)';
                    }}
                    onMouseLeave={e => {
                      e.target.style.transform = 'scale(1)';
                    }}
                  />
                ) : (
                  <>
                    {/* Visual placeholder inside the frame */}
                    <div style={{
                      position: 'absolute',
                      width: '90px',
                      height: '90px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(27,26,26,0.03) 0%, rgba(27,26,26,0) 70%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(27,26,26,0.02)',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '2rem',
                        color: 'rgba(27,26,26,0.15)',
                        fontStyle: 'italic',
                      }}>
                        {member.initials}
                      </span>
                    </div>

                    <div style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: '16px',
                      right: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: 'rgba(246, 245, 244, 0.4)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(27,26,26,0.05)',
                      padding: '10px 16px',
                      borderRadius: '100px',
                      opacity: 0.7,
                      transition: 'opacity 0.3s ease',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '9px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                      }}>
                        Image to be added
                      </span>
                      <ArrowUpRight size={10} style={{ color: 'var(--muted)' }} />
                    </div>
                  </>
                )}
              </div>

              {/* Text Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}>
                  <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.75rem',
                    fontWeight: 400,
                  }}>
                    {member.name}
                  </h3>
                  <span style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '9px',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    fontWeight: 500,
                  }}>
                    {member.role}
                  </span>
                </div>

                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  lineHeight: 1.6,
                  color: 'var(--muted)',
                  maxWidth: '100%',
                }}>
                  {member.bio}
                </p>

                {/* Social links */}
                <div style={{
                  display: 'flex',
                  gap: '16px',
                  marginTop: '12px',
                }}>
                  {member.socials.map((soc, sIdx) => {
                    const IconComponent = soc.icon;
                    return (
                      <a
                        key={sIdx}
                        href={soc.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hoverable"
                        title={soc.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          border: '1px solid var(--border)',
                          color: 'var(--muted)',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.color = 'var(--fg)';
                          e.currentTarget.style.borderColor = 'rgba(27, 26, 26, 0.2)';
                          e.currentTarget.style.background = 'rgba(27, 26, 26, 0.05)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.color = 'var(--muted)';
                          e.currentTarget.style.borderColor = 'var(--border)';
                          e.currentTarget.style.background = 'transparent';
                        }}
                      >
                        <IconComponent size={14} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
