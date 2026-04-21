import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { useTheme } from '../context/ThemeContext';

const typingWords = ['ML Engineer', 'Deep Learning', 'NLP Expert', 'LLM Builder', 'AI Enthusiast'];

export default function Hero() {
  const { theme } = useTheme();
  const typedText = useTypingEffect(typingWords);
  const dark = theme === 'dark';

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden ${
        dark ? 'bg-[#0a0a0f]' : 'bg-gray-50'
      }`}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(${dark ? '#fff' : '#000'} 1px, transparent 1px), linear-gradient(90deg, ${dark ? '#fff' : '#000'} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 border"
              style={{
                background: dark ? 'rgba(6,182,212,0.1)' : 'rgba(6,182,212,0.08)',
                borderColor: 'rgba(6,182,212,0.3)',
                color: '#06b6d4',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              SanthoshKumar{' '}
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              >
                S
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className={`text-lg sm:text-xl font-medium mb-3 ${dark ? 'text-gray-300' : 'text-gray-600'}`}
            >
              Machine Learning Engineer &amp; AI Enthusiast
            </motion.div>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="h-8 mb-6 flex items-center justify-center lg:justify-start"
            >
              <span
                className="text-lg font-semibold text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              >
                {typedText}
              </span>
              <span className="ml-0.5 w-0.5 h-6 bg-cyan-400 animate-pulse" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className={`text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8 ${
                dark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Building intelligent systems using Machine Learning, Deep Learning, and Generative AI.
              Turning data into decisions that matter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              >
                View Projects
              </motion.a>

              <motion.a
                href="/Santhoshkumar_Resume.pdf"
                download
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  dark
                    ? 'border-white/10 text-white hover:bg-white/5'
                    : 'border-gray-200 text-gray-900 hover:bg-black/5'
                }`}
              >
                <Download className="w-4 h-4" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex gap-3 justify-center lg:justify-start"
            >
              {[
                { icon: Github, href: 'https://github.com/TheSanthosh-dev', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/thesanthosh-dev', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:TheSanthosh.dev@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                    dark
                      ? 'border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/5'
                      : 'border-gray-200 text-gray-600 hover:text-cyan-600 hover:border-cyan-300 hover:bg-cyan-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #06b6d4, #10b981, transparent, #06b6d4)',
                  opacity: 0.4,
                }}
              />
              <div
                className="absolute -inset-4 rounded-full blur-2xl opacity-20"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              />
              <div
                className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2"
                style={{ borderColor: 'rgba(6,182,212,0.3)' }}
              >
                <img
                  src="/Dp2.jpg"
                  alt="Santhosh Kumar S"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className={`text-xs font-medium ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className={`w-4 h-4 ${dark ? 'text-gray-500' : 'text-gray-400'}`} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}