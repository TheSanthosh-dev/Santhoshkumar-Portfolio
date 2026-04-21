import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const experiences = [
  {
    company: 'Oasis Infobyte',
    role: 'Data Science Intern',
    period: 'Jul 2025 – Aug 2025',
    location: 'New Delhi (Remote)',
    color: '#06b6d4',
    highlights: [
      'Data cleaning and preprocessing using Python & pandas',
      'Feature engineering for ML model performance improvement',
      'Exploratory data analysis on real-world datasets',
      'Model training and evaluation pipeline development',
      'Applied analytical problem-solving to support project outcomes',
    ],
  },
  {
    company: 'InternPe',
    role: 'AI/ML Intern',
    period: 'Jun 2024 – Jul 2024',
    location: 'Coimbatore (Remote)',
    color: '#10b981',
    highlights: [
      'Hands-on AI/ML task execution and experimentation',
      'Data preprocessing and exploratory analysis',
      'Model understanding and basic ML concept implementation',
      'Gained exposure to end-to-end ML workflows',
      'Maintained professional dedication throughout the engagement',
    ],
  },
];

const education = [
  {
    institution: 'KGISL Institute of Technology',
    degree: 'B.Tech – Computer Science & Business Systems',
    period: '2022 – 2026',
    location: 'Coimbatore',
    color: '#3b82f6',
  },
  {
    institution: 'Kongu Vellalar Matric Higher Secondary School',
    degree: 'HSC',
    period: '2021 – 2022',
    location: 'Tiruppur',
    color: '#f59e0b',
  },
];

function TimelineItem({
  item,
  index,
  inView,
  dark,
  isLast,
}: {
  item: typeof experiences[0];
  index: number;
  inView: boolean;
  dark: boolean;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      className="relative pl-8"
    >
      {/* Vertical line */}
      {!isLast && (
        <motion.div
          initial={{ scaleY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.3, duration: 0.6 }}
          className="absolute left-[11px] top-12 bottom-0 w-px origin-top"
          style={{ background: `linear-gradient(to bottom, ${item.color}60, transparent)` }}
        />
      )}

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.4 }}
        className="absolute left-0 top-4 w-6 h-6 rounded-full flex items-center justify-center border-2"
        style={{
          background: dark ? '#111118' : '#fff',
          borderColor: item.color,
          boxShadow: `0 0 12px ${item.color}50`,
        }}
      >
        <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
      </motion.div>

      <div
        className={`mb-8 p-5 rounded-2xl border transition-all duration-300 group hover:border-opacity-50 ${
          dark
            ? 'bg-[#111118] border-white/8 hover:border-white/15'
            : 'bg-white border-gray-100 shadow-sm hover:shadow-md'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className={`font-bold text-base ${dark ? 'text-white' : 'text-gray-900'}`}>
              {item.role}
            </h3>
            <div
              className="text-sm font-semibold mt-0.5"
              style={{ color: item.color }}
            >
              {item.company}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            <div className={`flex items-center gap-1.5 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              <Calendar className="w-3 h-3" />
              {item.period}
            </div>
            <div className={`flex items-center gap-1.5 text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              <MapPin className="w-3 h-3" />
              {item.location}
            </div>
          </div>
        </div>

        <ul className="space-y-2">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: item.color }}
              />
              <span className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 ${dark ? 'bg-[#0a0a0f]' : 'bg-gray-50'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-400">
            Journey
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Experience &amp; Education
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-8"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)' }}
              >
                <Briefcase className="w-4 h-4 text-cyan-400" />
              </div>
              <h3 className={`font-bold text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>
                Work Experience
              </h3>
            </motion.div>

            {experiences.map((exp, i) => (
              <TimelineItem
                key={exp.company}
                item={exp}
                index={i}
                inView={inView}
                dark={dark}
                isLast={i === experiences.length - 1}
              />
            ))}
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className={`font-bold text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>
                Education
              </h3>
            </motion.div>

            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative pl-8 mb-6"
              >
                {i < education.length - 1 && (
                  <div
                    className="absolute left-[11px] top-12 bottom-0 w-px"
                    style={{ background: `linear-gradient(to bottom, ${edu.color}60, transparent)` }}
                  />
                )}
                <div
                  className="absolute left-0 top-4 w-6 h-6 rounded-full flex items-center justify-center border-2"
                  style={{
                    background: dark ? '#111118' : '#fff',
                    borderColor: edu.color,
                    boxShadow: `0 0 12px ${edu.color}50`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ background: edu.color }} />
                </div>
                <div
                  className={`p-5 rounded-2xl border ${
                    dark ? 'bg-[#111118] border-white/8' : 'bg-white border-gray-100 shadow-sm'
                  }`}
                >
                  <h4 className={`font-bold text-base ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {edu.institution}
                  </h4>
                  <p className="text-sm font-medium mt-0.5" style={{ color: edu.color }}>
                    {edu.degree}
                  </p>
                  <div className={`flex items-center gap-4 mt-2 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{edu.period}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{edu.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className={`mt-4 p-5 rounded-2xl border ${
                dark ? 'bg-[#111118] border-white/8' : 'bg-white border-gray-100 shadow-sm'
              }`}
            >
              <h4 className={`font-bold text-sm mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
                Certifications
              </h4>
              {['Udemy Certified Python Developer', 'Machine Learning – Coursera'].map((cert) => (
                <div
                  key={cert}
                  className={`flex items-center gap-2 py-1.5 text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  {cert}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
