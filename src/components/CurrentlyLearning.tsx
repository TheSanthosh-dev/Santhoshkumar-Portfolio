import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, BookOpen, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const learningItems = [
  {
    icon: Zap,
    title: 'Generative AI',
    desc: 'Exploring diffusion models, GANs, and prompt engineering techniques for creative and functional AI generation.',
    progress: 65,
    color: '#06b6d4',
  },
  {
    icon: BookOpen,
    title: 'Advanced NLP',
    desc: 'Deepening expertise in attention mechanisms, BERT variants, and multi-lingual language understanding.',
    progress: 55,
    color: '#10b981',
  },
  {
    icon: TrendingUp,
    title: 'LLM Optimization',
    desc: 'Studying quantization, LoRA fine-tuning, RLHF, and efficient inference strategies for large models.',
    progress: 40,
    color: '#3b82f6',
  },
];

export default function CurrentlyLearning() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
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
            Growth
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Currently Learning
          </h2>
          <p className={`mt-4 max-w-lg mx-auto text-base ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Continuously upskilling to stay at the frontier of AI and machine learning.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {learningItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5, ease: 'easeOut' }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative p-6 rounded-2xl border overflow-hidden transition-all ${
                  dark
                    ? 'bg-[#111118] border-white/8 hover:border-white/15'
                    : 'bg-white border-gray-100 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Background glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10 pointer-events-none"
                  style={{ background: item.color }}
                />

                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${item.color}18`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: item.color }} />
                </div>

                <h3 className={`font-bold text-base mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.desc}
                </p>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs font-medium ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Progress
                    </span>
                    <span className="text-xs font-bold" style={{ color: item.color }}>
                      {item.progress}%
                    </span>
                  </div>
                  <div
                    className={`h-1.5 rounded-full overflow-hidden ${dark ? 'bg-white/8' : 'bg-gray-100'}`}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${item.progress}%` } : {}}
                      transition={{ delay: i * 0.12 + 0.4, duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${item.color}, ${item.color}99)` }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
