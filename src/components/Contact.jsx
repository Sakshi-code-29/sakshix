import { useState } from 'react';
import { personal } from '../data/content.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available — silent fail */
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="mt-3 inline-flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors"
      aria-label="Copy email address"
    >
      {copied ? (
        <>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-green-400" aria-hidden="true"><path fillRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" /></svg>
          <span className="text-green-400">Copied!</span>
        </>
      ) : (
        <>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true"><path d="M5.5 3.5A1.5 1.5 0 0 1 7 2h2.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 1 .439 1.061V9.5A1.5 1.5 0 0 1 12 11V9.5a3 3 0 0 0-.879-2.121L9 5.257A3 3 0 0 0 6.879 4.5H5.5v-1Z" /><path d="M4 5a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 4 14h5a1.5 1.5 0 0 0 1.5-1.5V8.621a1.5 1.5 0 0 0-.44-1.06L7.94 5.439A1.5 1.5 0 0 0 6.878 5H4Z" /></svg>
          Copy address
        </>
      )}
    </button>
  );
}

function SocialLink({ href, label, children, disabled }) {
  if (disabled) {
    return (
      <span
        className="flex items-center gap-3 rounded-xl border border-purple-900/30 bg-white/[0.02] px-5 py-3.5 text-sm text-gray-600 cursor-not-allowed"
        title="Link coming soon"
      >
        {children}
        {label}
        <span className="ml-auto text-xs text-purple-700/70">(add link)</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl border border-purple-900/30 bg-white/[0.02] px-5 py-3.5 text-sm text-gray-300 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-950/20 hover:text-white hover:-translate-y-0.5"
    >
      {children}
      {label}
    </a>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    else if (values.name.trim().length < 2) next.name = 'Name must be at least 2 characters.';

    if (!values.email.trim()) next.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email address.';

    if (!values.message.trim()) next.message = 'Please write a message.';
    else if (values.message.trim().length < 10) next.message = 'Message should be at least 10 characters.';

    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // No backend yet: hand off to the user's mail client.
    const subject = encodeURIComponent(`Portfolio contact from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls = (hasError) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 focus:bg-white/[0.05] ${
      hasError ? 'border-red-500/60' : 'border-purple-900/40 focus:border-purple-500/70'
    }`;

  return (
    <div className="reveal">
      <p className="section-eyebrow mb-3">Contact</p>
      <h2 className="section-title mb-4">Let's connect</h2>
      <p className="text-gray-400 max-w-2xl mb-12">
        Have an opportunity, a question or just want to say hi? My inbox is always open.
      </p>

      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        {/* Info column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-6">
            <span className="text-2xl" aria-hidden="true">✉️</span>
            <p className="text-xs text-gray-500 uppercase tracking-wide mt-4 mb-1.5">Email</p>
            <a
              href={`mailto:${personal.email}`}
              className="text-sm text-gray-200 break-all hover:text-purple-300 transition-colors"
            >
              {personal.email}
            </a>
            <CopyEmailButton />
          </div>

          <div className="glass-card p-6">
            <span className="text-2xl" aria-hidden="true">📍</span>
            <p className="text-xs text-gray-500 uppercase tracking-wide mt-4 mb-1.5">Location</p>
            <p className="text-sm text-gray-200">{personal.location}</p>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Find me on</p>
            <SocialLink href={personal.github} label="GitHub" disabled={!personal.github}>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </SocialLink>
            <SocialLink href={personal.linkedin} label="LinkedIn" disabled={!personal.linkedin}>
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialLink>
          </div>
        </div>

        {/* Form column */}
        <form className="lg:col-span-3" onSubmit={handleSubmit} noValidate aria-label="Contact form">
          <div className="glass-card p-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name <span className="text-purple-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={inputCls(!!errors.name)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email <span className="text-purple-400" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputCls(!!errors.email)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300 mb-2">
                Message <span className="text-purple-400" aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={values.message}
                onChange={handleChange}
                placeholder="Tell me about your opportunity or question…"
                className={`${inputCls(!!errors.message)} resize-y min-h-28`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.message}</p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full justify-center">
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M3.105 2.289a.75.75 0 0 0-.826.95l1.414 4.925A1.5 1.5 0 0 0 5.135 9.25h6.115a.75.75 0 0 1 0 1.5H5.135a1.5 1.5 0 0 0-1.442 1.086l-1.414 4.926a.75.75 0 0 0 .826.95 28.896 28.896 0 0 0 15.293-7.154.75.75 0 0 0 0-1.115A28.897 28.897 0 0 0 3.105 2.289Z" />
              </svg>
            </button>

            {sent && (
              <p className="text-sm text-green-400" role="status">
                Opening your email app with the message pre-filled. If it doesn't open, write to{' '}
                <a href={`mailto:${personal.email}`} className="underline hover:text-green-300">
                  {personal.email}
                </a>
                .
              </p>
            )}

            <p className="text-xs text-gray-600 text-center">
              Prefer email? Reach me directly at{' '}
              <a href={`mailto:${personal.email}`} className="text-purple-400 hover:text-purple-300 underline">
                {personal.email}
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
