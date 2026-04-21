import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Brain, Layers, MessageSquare } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

type Tag = 'All' | 'ML' | 'Deep Learning' | 'NLP';

const projects = [
  {
    id: 1,
    icon: Brain,
    iconColor: '#06b6d4',
    title: 'Customer Churn Prediction System',
    subtitle: 'Food Delivery Platform',
    description:
      'End-to-end churn prediction system using KMeans segmentation and XGBoost to identify high-risk customers. Engineered behavioral and sentiment features from transactional data with AUC optimization.',
    features: [
      'KMeans customer segmentation',
      'Advanced feature & sentiment engineering',
      'REST API deployment via FastAPI',
      'AUC-optimized with early stopping',
    ],
    tags: ['ML', 'Deployment', 'Backend'],
    category: 'ML' as Tag,
    metrics: { label: 'Approach', value: 'XGBoost + KMeans' },
    gradient: 'from-cyan-500/20 to-emerald-500/10',
    borderGlow: '#06b6d4',
  },
  {
    id: 2,
    icon: Layers,
    iconColor: '#10b981',
    title: 'Brain Tumor Classification',
    subtitle: 'CNN-Based Medical Imaging',
    description:
      'Deep CNN for classifying brain tumor MRI images. Implemented data augmentation and model optimization, achieving 95%+ validation accuracy with robust evaluation using confusion matrix metrics.',
    features: [
      'CNN architecture with TF/PyTorch',
      'Image preprocessing & augmentation',
      '95%+ validation accuracy',
      'Confusion matrix evaluation',
    ],
    tags: ['Deep Learning', 'CNN', 'Computer Vision'],
    category: 'Deep Learning' as Tag,
    metrics: { label: 'Accuracy', value: '95%+' },
    gradient: 'from-emerald-500/20 to-teal-500/10',
    borderGlow: '#10b981',
  },
  {
    id: 3,
    icon: MessageSquare,
    iconColor: '#3b82f6',
    title: 'LLM Question Answering System',
    subtitle: 'Transformer-Based NLP',
    description:
      'QA system using transformer-based LLMs with Hugging Face and PyTorch. Fine-tuned on domain-specific datasets for improved contextual understanding and real-time query handling.',
    features: [
      'Transformer-based architecture',
      'Domain-specific fine-tuning',
      'EM & F1-score evaluation',
      'Optimized inference pipeline',
    ],
    tags: ['NLP', 'LLM', 'Transformers'],
    category: 'NLP' as Tag,
    metrics: { label: 'Framework', value: 'Hugging Face' },
    gradient: 'from-blue-500/20 to-cyan-500/10',
    borderGlow: '#3b82f6',
  },
];

const filters: Tag[] = ['All', 'ML', 'Deep Learning', 'NLP'];

function ProjectCard({
  project,
  index,
  dark,
}: {
  project: typeof projects[0];
  index: number;
  dark: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`group relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
        dark
          ? 'bg-[#111118] border-white/8 hover:border-white/15'
          : 'bg-white border-gray-100 shadow-sm hover:shadow-xl hover:border-gray-200'
      }`}
    >
      {/* Top gradient bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${project.gradient.replace('/20', '').replace('/10', '')}`}
        style={{
          background: `linear-gradient(90deg, ${project.borderGlow}, transparent)`,
        }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at 30% 0%, ${project.borderGlow}10, transparent 60%)`,
        }}
      />

      <div className="relative p-6 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `${project.borderGlow}18`,
              border: `1px solid ${project.borderGlow}30`,
            }}
          >
            <Icon className="w-6 h-6" style={{ color: project.borderGlow }} />
          </div>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-lg"
            style={{
              background: `${project.borderGlow}18`,
              color: project.borderGlow,
              border: `1px solid ${project.borderGlow}30`,
            }}
          >
            {project.metrics.label}: {project.metrics.value}
          </span>
        </div>

        <div className="mb-1">
          <h3 className={`font-bold text-lg leading-snug ${dark ? 'text-white' : 'text-gray-900'}`}>
            {project.title}
          </h3>
          <p className={`text-sm mt-0.5 ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
            {project.subtitle}
          </p>
        </div>

        <p className={`text-sm leading-relaxed mt-3 mb-4 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
          {project.description}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-5 flex-1">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: project.borderGlow }}
              />
              <span className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{f}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
                dark ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t border-white/5">
          <motion.a
            href="https://github.com/TheSanthosh-dev"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium flex-1 justify-center border transition-colors ${
              dark
                ? 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                : 'border-gray-200 text-gray-700 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Github className="w-4 h-4" />
            Code
          </motion.a>

        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  const [activeFilter, setActiveFilter] = useState<Tag>('All');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-24 ${dark ? 'bg-[#0d0d14]' : 'bg-white'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3 text-cyan-400">
            Portfolio
          </span>
          <h2 className={`text-3xl sm:text-4xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>
            Featured Projects
          </h2>
          <p className={`mt-4 max-w-lg mx-auto text-base ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Real-world AI & ML systems built from scratch, deployed and evaluated.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {filters.map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? 'text-white'
                  : dark
                  ? 'text-gray-400 border border-white/10 hover:border-white/20 hover:text-white'
                  : 'text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-gray-900'
              }`}
              style={
                activeFilter === f
                  ? { background: 'linear-gradient(135deg, #06b6d4, #10b981)' }
                  : undefined
              }
            >
              {f}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} dark={dark} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
