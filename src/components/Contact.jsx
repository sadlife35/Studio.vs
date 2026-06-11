import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, MapPin } from 'lucide-react';

const ConsultationForm = () => {
  const [step, setStep] = useState(1);
  const [service, setService] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const services = ['Web Design', 'Custom Software', 'AI Automation', 'Consultation'];

  const handleServiceSelect = (svc) => {
    setService(svc);
    setStep(2);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setStep(3);
    }, 1200);
  };

  const handleReset = () => {
    setStep(1);
    setService('');
    setFormData({ name: '', email: '', details: '' });
    setIsSuccess(false);
  };

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: '8px',
      padding: 'clamp(24px, 4vw, 40px)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      minHeight: '410px',
      justifyContent: 'center',
    }}>
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', lineHeight: 1.2, color: 'var(--fg)', marginBottom: '8px' }}>
                What are we building?
              </h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--muted)', margin: 0 }}>
                Select a service area to kickstart your project strategy.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {services.map((svc) => (
                <button
                  key={svc}
                  onClick={() => handleServiceSelect(svc)}
                  className="hoverable"
                  data-cursor="go"
                  style={{
                    padding: '14px 18px',
                    border: '1px solid var(--border)',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 500,
                    textAlign: 'left',
                    color: 'var(--fg)',
                    background: 'var(--bg)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--fg)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {svc}
                  <span style={{ opacity: 0.4 }}>→</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.form
            key="step2"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--dim)' }}>
                  Service: {service}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="hoverable"
                  style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)', textDecoration: 'underline' }}
                >
                  Change
                </button>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', lineHeight: 1.2, color: 'var(--fg)' }}>
                Tell us about you.
              </h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input
                required
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                style={{
                  padding: '14px 16px',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  background: 'var(--bg)',
                  color: 'var(--fg)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                style={{
                  padding: '14px 16px',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  background: 'var(--bg)',
                  color: 'var(--fg)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
              <textarea
                name="details"
                placeholder="Project Brief / Details"
                rows={3}
                value={formData.details}
                onChange={handleInputChange}
                style={{
                  padding: '14px 16px',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  background: 'var(--bg)',
                  color: 'var(--fg)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  outline: 'none',
                  resize: 'none',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="hoverable"
              data-cursor="send"
              style={{
                width: '100%',
                padding: '16px',
                background: 'var(--fg)',
                color: 'var(--bg)',
                border: 'none',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'opacity 0.3s',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? 'Sending Brief...' : 'Submit Brief →'}
            </button>
          </motion.form>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center', textAlign: 'center' }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'var(--surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--fg)',
              marginBottom: '8px',
            }}>
              ✓
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', lineHeight: 1.2, color: 'var(--fg)', marginBottom: '8px' }}>
                Thank you!
              </h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--muted)', maxWidth: '280px', margin: '0 auto 20px' }}>
                Your project brief has been received. We will analyze it and reach back within 24 hours.
              </p>
            </div>
            <button
              onClick={handleReset}
              className="hoverable"
              data-cursor="reset"
              style={{
                padding: '10px 24px',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                fontFamily: 'var(--font-sans)',
                fontSize: '9px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--fg)',
                background: 'transparent',
                transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--fg)'; e.currentTarget.style.color = 'var(--bg)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--fg)'; }}
            >
              Send Another Request
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative' }}>
        
        {/* Decorative Rotating Stamp (from the Nikhol Wards image style) */}
        <div style={{
          position: 'absolute',
          right: 'clamp(24px, 5vw, 80px)',
          top: '-30px',
          width: '130px',
          height: '130px',
          zIndex: 5,
          pointerEvents: 'none',
        }} className="desktop-only">
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            viewBox="0 0 100 100"
            style={{ width: '100%', height: '100%' }}
          >
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="transparent"
            />
            <text style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '8.2px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              fill: 'var(--fg)',
              opacity: 0.8,
              fontWeight: 500,
            }}>
              <textPath xlinkHref="#circlePath" startOffset="0%">
                SAY HI • SAY HI • SAY HI • SAY HI •
              </textPath>
            </text>
          </motion.svg>
        </div>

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
            Get In Touch
          </span>
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 6vw, 6rem)',
            lineHeight: 1,
            maxWidth: '900px',
          }}>
            Let's Build Something{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Valuable</span>{' '}
            Together.
          </h2>
        </motion.div>

        {/* Contact Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(40px, 8vw, 100px)',
          alignItems: 'start',
        }}>
          {/* Left Column: Description & Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '16px',
              lineHeight: 1.8,
              color: 'var(--muted)',
              maxWidth: '540px',
            }}>
              Whether you need a website, business software, or AI automation, we're ready to help. Reach out through any of our channels or book a consultation directly.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Email */}
              <a
                href="mailto:hello@studio.vs"
                className="hoverable"
                data-cursor="write"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  transition: 'border-color 0.3s, transform 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--fg)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--fg)',
                }}>
                  <Mail size={16} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '2px' }}>Email</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, color: 'var(--fg)' }}>hello@studio.vs</div>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/#"
                target="_blank"
                rel="noopener noreferrer"
                className="hoverable"
                data-cursor="chat"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  transition: 'border-color 0.3s, transform 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--fg)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--fg)',
                }}>
                  <MessageSquare size={16} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '2px' }}>WhatsApp</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, color: 'var(--fg)' }}>+91 98765 43210</div>
                </div>
              </a>

              {/* Location */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--fg)',
                }}>
                  <MapPin size={16} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dim)', marginBottom: '2px' }}>Location</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, color: 'var(--fg)' }}>Chennai, India</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Consultation Card / Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ width: '100%' }}
          >
            <ConsultationForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
