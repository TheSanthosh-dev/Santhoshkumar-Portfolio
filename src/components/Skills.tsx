import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Layers, MessageSquare, Wrench, Database } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const skillCategories = [
  {
    icon: Brain,
    title: 'Machine Learning',
    color: '#06b6d4',
    skills: ['Supervised Learning', 'Unsupervised Learning', 'XGBoost', 'KMeans', 'AUC Optimization', 'Scikit-learn'],
  },
  {
    icon: Layers,
    title: 'Deep Learning',
    color: '#10b981',
    skills: ['Convolutional Neural Networks', 'Neural Networks', 'Data Augmentation', 'Transfer Learning', 'Model Optimization'],
  },
  {
    icon: MessageSquare,
    title: 'NLP & LLMs',
    color: '#3b82f6',
    skills: ['Transformers', 'Hugging Face', 'Fine-tuning', 'Tokenization', 'Question Answering', 'Text Preprocessing'],
  },
  {
    icon: Wrench,
    title: 'Tools & Frameworks',
    color: '#f59e0b',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'FastAPI', 'Jupyter', 'Git'],
  },
  {
    icon: Database,
    title: 'Data Engineering',
    color: '#ec4899',
    skills: ['Feature Engineering', 'EDA', 'Data Preprocessing', 'Sentiment Analysis', 'REST APIs', 'Model Deployment'],
  },
];

function SkillCard({
  category,
  index,
  dark,
}: {
  category: typeof skillCategories[0];
  index: number;
  dark: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const Icon = category.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative p-6 rounded-2xl border transition-all duration-300 overflow-hidden ${
        dark
          ? 'bg-[#111118] border-white/8 hover:border-white/15'
          : 'bg-white border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200'
      }`}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${category.color}12, transparent 70%)`,
        }}
      />

      <div className="relative">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${category.color}18`, border: `1px solid ${category.color}30` }}
        >
          <Icon className="w-5 h-5" style={{ color: category.color }} />
        </div>

        <h3 className={`font-bold text-base mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
          {category.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => (
            <span
              key={skill}
              className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                dark
                  ? 'bg-white/5 text-gray-300 hover:bg-white/10'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="skills"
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
            Technical Skills
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            What I Work With
          </h2>
          <p className={`mt-4 max-w-lg mx-auto text-base ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            A curated toolkit built through hands-on projects and real-world ML engineering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} index={i} dark={dark} />
          ))}
        </div>
      </div>
    </section>
  );
}
