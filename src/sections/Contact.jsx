import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { sendContactEmail, isEmailJSConfigured } from '../services/emailService';
import { siteConfig } from '../config/site';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    purpose: 'Opportunity',
    // Honeypot field for bot detection (must remain empty)
    honeypot: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null); // { type: 'success' | 'error' | 'warning', message: string }
  const hasConfig = isEmailJSConfigured();

  const purposeOptions = ['Opportunity', 'Collaboration', 'Question', 'Other'];

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Name must be under 100 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g., name@example.com).';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    } else if (formData.subject.trim().length > 150) {
      newErrors.subject = 'Subject must be under 150 characters.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    } else if (formData.message.trim().length > 5000) {
      newErrors.message = 'Message must be under 5,000 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePurposeChange = (purpose) => {
    setFormData((prev) => ({ ...prev, purpose }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus(null);

    // Spam honeypot check: If filled, silently drop
    if (formData.honeypot) {
      console.warn('Bot submission blocked.');
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await sendContactEmail({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        purpose: formData.purpose,
      });

      if (result.success) {
        setSubmissionStatus({
          type: 'success',
          message: result.message || 'Your message has been sent successfully. I will get back to you soon!',
        });
        // Reset form on verified success
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          purpose: 'Opportunity',
          honeypot: '',
        });
      } else if (result.isConfigMissing) {
        setSubmissionStatus({
          type: 'warning',
          message: result.message,
        });
      } else {
        setSubmissionStatus({
          type: 'error',
          message: result.message || 'Failed to dispatch email. Please check your connection and try again.',
        });
      }
    } catch (err) {
      setSubmissionStatus({
        type: 'error',
        message: 'An unexpected error occurred while sending. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 scroll-mt-28">
      {/* Outer Card with Radial Glow Background */}
      <div
        className="relative overflow-hidden rounded-[28px] p-6 sm:p-12 md:p-16 text-center"
        style={{
          background: 'linear-gradient(180deg, rgba(167, 139, 250, 0.07) 0%, rgba(96, 165, 250, 0.03) 100%)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 0%, rgba(167, 139, 250, 0.18), transparent 60%)',
          }}
        />

        {/* Section Heading */}
        <div className="reveal-on-scroll relative z-10 max-w-[640px] mx-auto mb-10">
          <div
            className="font-mono text-[12px] uppercase tracking-[0.1em] mb-3 inline-flex items-center gap-2"
            style={{ color: 'var(--accent)' }}
          >
            <Sparkles size={14} />
            Let's Connect
          </div>

          <h2 className="text-[clamp(32px,4.5vw,56px)] tracking-[-0.03em] font-bold leading-[1.08] text-[var(--text)]">
            Let's build something{' '}
            <span className="font-serif-italic text-gradient-2">great</span>.
          </h2>

          <p className="mt-4 text-[16px] leading-relaxed" style={{ color: 'var(--text-dim)' }}>
            Have a project in mind, an opportunity, or want to discuss full-stack architecture?
            Drop me a message below.
          </p>
        </div>

        {/* EmailJS Setup Status Banner if not yet configured */}
        {!hasConfig && (
          <div
            className="relative z-10 max-w-[580px] mx-auto mb-8 p-4 rounded-2xl flex items-start gap-3 text-left text-[13px]"
            style={{
              background: 'rgba(251, 191, 36, 0.08)',
              border: '1px solid rgba(251, 191, 36, 0.25)',
              color: 'var(--text)',
            }}
          >
            <AlertCircle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-amber-400 mb-0.5">EmailJS Configuration Notice</div>
              <div style={{ color: 'var(--text-dim)' }}>
                EmailJS is in setup mode. Configure your Service ID, Template ID, and Public Key in{' '}
                <code className="px-1.5 py-0.5 rounded bg-amber-400/10 font-mono text-[11px]">.env</code> to deliver messages directly to your Gmail inbox. (See README for setup instructions).
              </div>
            </div>
          </div>
        )}

        {/* Contact Form */}
        <div className="reveal-on-scroll reveal-delay-1 relative z-10 max-w-[580px] mx-auto">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 text-left">
            {/* Honeypot field (hidden from screen, trapped for bots) */}
            <input
              type="text"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />

            {/* Purpose Selector */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-[0.1em] mb-2" style={{ color: 'var(--text-mute)' }}>
                What's this about?
              </label>
              <div className="flex flex-wrap gap-2">
                {purposeOptions.map((opt) => {
                  const isSelected = formData.purpose === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handlePurposeChange(opt)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-all duration-150 cursor-pointer ${
                        isSelected ? 'shadow-sm' : 'badge-pill'
                      }`}
                      style={
                        isSelected
                          ? {
                              background: 'var(--text)',
                              color: 'var(--bg)',
                              border: '1px solid var(--text)',
                            }
                          : undefined
                      }
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-[0.1em] mb-1.5" style={{ color: 'var(--text-mute)' }}>
                Your Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                required
                placeholder="Jane Doe"
                className="w-full h-12 px-4 rounded-xl text-[14px] transition-colors focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  border: errors.name ? '1px solid #f43f5e' : '1px solid var(--border-strong)',
                  color: 'var(--text)',
                }}
              />
              {errors.name && <span className="text-rose-400 text-[12px] mt-1 block">{errors.name}</span>}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-[0.1em] mb-1.5" style={{ color: 'var(--text-mute)' }}>
                Your Email <span className="text-rose-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                maxLength={320}
                required
                placeholder="jane@example.com"
                className="w-full h-12 px-4 rounded-xl text-[14px] transition-colors focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  border: errors.email ? '1px solid #f43f5e' : '1px solid var(--border-strong)',
                  color: 'var(--text)',
                }}
              />
              {errors.email && <span className="text-rose-400 text-[12px] mt-1 block">{errors.email}</span>}
            </div>

            {/* Subject Field */}
            <div>
              <label htmlFor="subject" className="block font-mono text-[11px] uppercase tracking-[0.1em] mb-1.5" style={{ color: 'var(--text-mute)' }}>
                Subject <span className="text-rose-400">*</span>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                maxLength={150}
                required
                placeholder="Project collaboration / Frontend role"
                className="w-full h-12 px-4 rounded-xl text-[14px] transition-colors focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  border: errors.subject ? '1px solid #f43f5e' : '1px solid var(--border-strong)',
                  color: 'var(--text)',
                }}
              />
              {errors.subject && <span className="text-rose-400 text-[12px] mt-1 block">{errors.subject}</span>}
            </div>

            {/* Message Field with Character Counter */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--text-mute)' }}>
                  Message <span className="text-rose-400">*</span>
                </label>
                <span className="font-mono text-[11px]" style={{ color: 'var(--text-mute)' }}>
                  {formData.message.length} / 5,000
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                maxLength={5000}
                required
                placeholder="A few sentences about your requirements, project timeline, or opportunity."
                className="w-full p-4 rounded-xl text-[14px] resize-none transition-colors focus:outline-none"
                style={{
                  background: 'var(--input-bg)',
                  border: errors.message ? '1px solid #f43f5e' : '1px solid var(--border-strong)',
                  color: 'var(--text)',
                }}
              />
              {errors.message && <span className="text-rose-400 text-[12px] mt-1 block">{errors.message}</span>}
            </div>

            {/* Submission Status Alerts */}
            {submissionStatus && (
              <div
                className="p-4 rounded-xl flex items-start gap-3 text-[13.5px] transition-all"
                style={{
                  background:
                    submissionStatus.type === 'success'
                      ? 'rgba(52, 211, 153, 0.1)'
                      : submissionStatus.type === 'warning'
                      ? 'rgba(251, 191, 36, 0.1)'
                      : 'rgba(244, 63, 94, 0.1)',
                  border:
                    submissionStatus.type === 'success'
                      ? '1px solid rgba(52, 211, 153, 0.3)'
                      : submissionStatus.type === 'warning'
                      ? '1px solid rgba(251, 191, 36, 0.3)'
                      : '1px solid rgba(244, 63, 94, 0.3)',
                  color: 'var(--text)',
                }}
              >
                {submissionStatus.type === 'success' ? (
                  <CheckCircle2 size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
                )}
                <span>{submissionStatus.message}</span>
              </div>
            )}

            {/* Submit Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-mute)' }}>
                Delivered safely via EmailJS to Gmail
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 h-[46px] rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
                style={{
                  background: 'var(--text)',
                  color: 'var(--bg)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
