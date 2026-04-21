import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Database, Cpu, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const highlights = [
  { icon: Brain, label: 'ML Model Development', desc: 'End-to-end pipelines with XGBoost, sklearn' },
  { icon: Database, label: 'Data Engineering', desc: 'Preprocessing, feature engineering, EDA' },
  { icon: Layers, label: 'Deep Learning & CNNs', desc: 'TensorFlow, PyTorch, image classification' },
  { icon: Cpu, label: 'NLP & LLMs', desc: 'Transformers, Hugging Face, fine-tuning' },
];

const stats = [
  { value: '3+', label: 'Projects Completed' },
  { value: '2', label: 'Internships' },
  { value: '15+', label: 'Technologies' },
  { value: '95%', label: 'Model Accuracy' },
];

function StatCard({ value, label, index, dark }: { value: string; label: string; index: number; dark: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      className={`rounded-2xl p-5 text-center border ${
        dark
          ? 'bg-white/3 border-white/8 hover:border-cyan-400/30'
          : 'bg-white border-gray-100 shadow-sm hover:border-cyan-300'
      } transition-colors duration-300`}
    >
      <div
        className="text-2xl font-bold text-transparent bg-clip-text mb-1"
        style={{ backgroundImage: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
      >
        {value}
      </div>
      <div className={`text-xs font-medium ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{label}</div>
    </motion.div>
  );
}

export default function About() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="about"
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
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-400"
          >
            About Me
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Crafting Intelligence from Data
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className={`text-lg leading-relaxed mb-6 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
              Machine Learning-focused Computer Science student with experience in building end-to-end ML pipelines,
              model deployment, and real-world AI solutions.
            </p>
            <p className={`text-base leading-relaxed mb-8 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Currently pursuing B.Tech at KGISL Institute of Technology (2022–2026), I focus on translating
              complex business problems into intelligent data-driven systems. My work spans classical ML,
              deep learning for computer vision, and transformer-based NLP — with a growing focus on
              Generative AI and LLM optimization.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((s, i) => (
                <StatCard key={s.label} value={s.value} label={s.label} index={i} dark={dark} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid gap-4"
          >
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 ${
                  dark
                    ? 'bg-white/3 border-white/8 hover:border-cyan-400/30 hover:bg-white/5'
                    : 'bg-gray-50 border-gray-100 hover:border-cyan-200 hover:bg-cyan-50/30'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(16,185,129,0.15))' }}
                >
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className={`font-semibold text-sm mb-0.5 ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {label}
                  </div>
                  <div className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
