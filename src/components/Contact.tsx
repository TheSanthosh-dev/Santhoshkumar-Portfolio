import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'TheSanthosh.dev@gmail.com', href: 'mailto:TheSanthosh.dev@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 7010802515', href: 'tel:+917010802515' },
  { icon: MapPin, label: 'Location', value: 'Tiruppur, Tamil Nadu, India', href: null },
];

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/TheSanthosh-dev', handle: '@TheSanthosh-dev' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/thesanthosh-dev', handle: '@TheSanthosh-dev' },
];

export default function Contact() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 ${
    dark
      ? 'bg-white/3 border-white/10 text-white placeholder-gray-500 focus:border-cyan-400/50 focus:bg-white/5'
      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-cyan-400 focus:bg-white'
  }`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 ${dark ? 'bg-[#0d0d14]' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-400">
            Get In Touch
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Let's Work Together
          </h2>
          <p className={`mt-4 max-w-lg mx-auto text-base ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Open to ML engineering roles, internships, and collaborative AI projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                  dark ? 'bg-[#111118] border-white/8' : 'bg-gray-50 border-gray-100'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)' }}
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <div className={`text-xs font-medium mb-0.5 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                    {label}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className={`text-sm font-medium hover:text-cyan-400 transition-colors ${
                        dark ? 'text-gray-200' : 'text-gray-800'
                      }`}
                    >
                      {value}
                    </a>
                  ) : (
                    <span className={`text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                      {value}
                    </span>
                  )}
                </div>
              </div>
            ))}

            <div className={`p-4 rounded-xl border ${dark ? 'bg-[#111118] border-white/8' : 'bg-gray-50 border-gray-100'}`}>
              <div className={`text-xs font-medium mb-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                Social Profiles
              </div>
              <div className="space-y-2">
                {socials.map(({ icon: Icon, label, href, handle }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 p-2.5 rounded-lg transition-colors ${
                      dark ? 'hover:bg-white/5 text-gray-300 hover:text-white' : 'hover:bg-gray-100 text-gray-700 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <div>
                      <span className="text-sm font-medium">{label}</span>
                      <div className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{handle}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`lg:col-span-3 p-6 sm:p-8 rounded-2xl border ${
              dark ? 'bg-[#111118] border-white/8' : 'bg-white border-gray-100 shadow-sm'
            }`}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full py-12 text-center"
              >
                <CheckCircle className="w-12 h-12 text-emerald-400 mb-4" />
                <h3 className={`font-bold text-xl mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                  Message Sent!
                </h3>
                <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Thanks for reaching out. I'll get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about the opportunity or project..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white transition-opacity hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
