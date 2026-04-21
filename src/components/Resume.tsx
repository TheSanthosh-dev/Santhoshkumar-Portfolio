import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, FileText, Eye } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Resume() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="resume"
      ref={ref}
      className={`py-20 ${dark ? 'bg-[#0d0d14]' : 'bg-white'}`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className={`relative overflow-hidden rounded-2xl border p-8 sm:p-12 text-center ${
            dark ? 'bg-[#111118] border-white/8' : 'bg-gray-50 border-gray-200'
          }`}
        >
          {/* Background decoration */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 30% 50%, #06b6d4, transparent 50%), radial-gradient(circle at 70% 50%, #10b981, transparent 50%)`,
            }}
          />

          <div className="relative">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(16,185,129,0.15))',
                border: '1px solid rgba(6,182,212,0.3)',
              }}
            >
              <FileText className="w-7 h-7 text-cyan-400" />
            </div>

            <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-400">
              Resume
            </span>

            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
              Download My Resume
            </h2>
            <p className={`text-base max-w-md mx-auto mb-8 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Get a detailed overview of my skills, experience, and projects in a clean, one-page format.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <motion.a
                href="/Resume_ML.pdf"
                download="SanthoshKumarS_Resume.pdf"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              >
                <Download className="w-4 h-4" />
                Download PDF
              </motion.a>

              <motion.a
                href="/Santhoshkumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-sm border transition-all ${
                  dark
                    ? 'border-white/10 text-white hover:bg-white/5'
                    : 'border-gray-300 text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Eye className="w-4 h-4" />
                View Online
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
