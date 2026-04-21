import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Brain, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { theme } = useTheme();
  const dark = theme === 'dark';

  return (
    <footer className={`border-t ${dark ? 'bg-[#0a0a0f] border-white/5' : 'bg-gray-50 border-gray-200'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>
                SanthoshKumar S
              </div>
              <div className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-500'}`}>
                ML Engineer &amp; AI Enthusiast
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`text-sm transition-colors ${
                  dark ? 'text-gray-500 hover:text-white' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: 'https://github.com/TheSanthosh-dev' },
              { icon: Linkedin, href: 'https://linkedin.com/in/thesanthosh-dev' },
              { icon: Mail, href: 'mailto:TheSanthosh.dev@gmail.com' },
            ].map(({ icon: Icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                  dark
                    ? 'border-white/10 text-gray-500 hover:text-cyan-400 hover:border-cyan-400/30'
                    : 'border-gray-200 text-gray-500 hover:text-cyan-600 hover:border-cyan-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className={`mt-8 pt-6 border-t text-center text-xs ${
          dark ? 'border-white/5 text-gray-600' : 'border-gray-200 text-gray-400'
        }`}>
          <span>Built with </span>
          <Heart className="inline w-3 h-3 text-red-400 mx-0.5" />
          <span> by SanthoshKumar S &nbsp;&middot;&nbsp; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
