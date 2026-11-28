import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import content from '../content.js';

const { contact, profile } = content;

const iconProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  className: 'w-4 h-4 text-white',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

// Icons available for contact.socials[].icon in content.js
const icons = {
  linkedin: (
    <svg {...iconProps}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  github: (
    <svg {...iconProps}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  email: (
    <svg {...iconProps}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  phone: (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
};

const inputClass =
  'w-full bg-[#111] text-white text-sm rounded-lg px-4 py-3 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all placeholder:text-gray-600 border border-transparent';

const Field = ({ field, type = 'text', name, required = false }) => (
  <div className="flex flex-col gap-1.5 w-full md:w-1/2">
    <label className="text-xs text-gray-400 font-medium">{field.label}</label>
    <input
      type={type}
      name={name}
      placeholder={field.placeholder}
      required={required}
      className={inputClass}
    />
  </div>
);

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ text: '', type: '' });

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    if (!name || !email || !message) {
      setStatus({ text: contact.status.missing, type: 'error' });
      return;
    }

    setLoading(true);
    setStatus({ text: '', type: '' });

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus({ text: contact.status.success, type: 'success' });
        formRef.current.reset();
      })
      .catch((error) => {
        console.error('EmailJS error:', error);
        setStatus({ text: contact.status.error, type: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div
      id="contact"
      className="relative min-h-screen text-white font-sans flex items-center overflow-hidden [clip-path:inset(0)]"
    >
      {/* Background video (fixed, clipped to this section) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-[100vh] object-cover z-0"
      >
        <source src={contact.video} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/70 z-0 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 flex flex-col lg:flex-row gap-20 lg:gap-32 relative z-10">
        {/* Left column */}
        <div className="w-full lg:w-5/12 flex flex-col justify-start">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-800 drop-shadow-2xl mb-16">
            {contact.heading}
          </h2>

          <div className="flex flex-col gap-10">
            <div className="hidden md:block">
              <p className="text-gray-400 text-sm mb-2">{contact.labels.email}</p>
              <a
                href={`mailto:${profile.email}`}
                className="text-xl tracking-wide hover:text-gray-300 transition-colors"
              >
                {profile.email}
              </a>
            </div>

            <div className="hidden md:block">
              <p className="text-gray-400 text-sm mb-2">{contact.labels.phone}</p>
              <a
                href={profile.phoneHref}
                className="text-xl tracking-wide hover:text-gray-300 transition-colors"
              >
                {profile.phone}
              </a>
            </div>

            <div className="hidden md:block">
              <p className="text-gray-400 text-sm mb-2">{contact.labels.location}</p>
              <p className="text-xl tracking-wide">{profile.location}</p>
            </div>

            <div className="mt-4 flex flex-col items-center md:items-start">
              <p className="text-gray-400 text-sm mb-4">{contact.labels.follow}</p>
              <div className="flex items-center justify-center md:justify-start gap-3">
                {contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    {icons[social.icon]}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: form */}
        <div className="w-full lg:w-7/12 flex flex-col lg:pt-4">
          <form ref={formRef} className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-4 w-full">
              <Field field={contact.form.name} name="name" required />
              <Field field={contact.form.email} type="email" name="email" required />
            </div>

            <div className="flex flex-col md:flex-row gap-4 w-full">
              <Field field={contact.form.phone} type="tel" name="phone" />
              <Field field={contact.form.subject} name="subject" />
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs text-gray-400 font-medium">
                {contact.form.message.label}
              </label>
              <textarea
                name="message"
                placeholder={contact.form.message.placeholder}
                rows="5"
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            {status.text && (
              <div
                className={`text-sm px-4 py-3 rounded-lg border ${
                  status.type === 'success'
                    ? 'bg-green-500/10 border-green-500/50 text-green-400'
                    : 'bg-red-500/10 border-red-500/50 text-red-400'
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black text-sm font-semibold rounded-lg py-3 hover:bg-gray-200 transition-colors mt-2 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5 text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {contact.form.sending}
                </>
              ) : (
                contact.form.submit
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
