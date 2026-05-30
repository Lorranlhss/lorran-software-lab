import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import heroImage from '../assets/hero-lorran-software-lab.png';

type HeroAction = {
  label: string;
  href: string;
  icon: LucideIcon;
  variant: 'primary' | 'secondary' | 'ghost';
  download?: boolean;
};

const actions: HeroAction[] = [
  { label: 'Ver projetos', href: '#projetos', icon: ArrowRight, variant: 'primary' },
  { label: 'Baixar currículo', href: '/curriculum/CURRICULUM.md', icon: Download, variant: 'secondary', download: true },
  { label: 'GitHub', href: 'https://github.com/placeholder', icon: Github, variant: 'ghost' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/placeholder', icon: Linkedin, variant: 'ghost' },
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden pt-28">
      <img
        src={heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="eager"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050816_0%,rgba(5,8,22,.90)_34%,rgba(5,8,22,.55)_100%)]" />
      <div className="absolute inset-0 bg-radial-grid" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container relative z-10 grid min-h-[calc(100vh-7rem)] items-center gap-12 pb-20 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <span className="section-eyebrow">Software Engineer Portfolio</span>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
            Lorran Henrique
          </h1>
          <p className="mt-5 max-w-3xl text-lg font-medium text-cyan-100 md:text-2xl">
            Software Engineer | Full Stack Developer | Android Developer | IT Infrastructure Specialist
          </p>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Construindo soluções digitais com código limpo, arquitetura sólida e visão real de produto.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <a key={action.label} href={action.href} className={`btn btn-${action.variant}`} target={action.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" download={action.download}>
                  <Icon size={18} />
                  {action.label}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          className="relative hidden lg:block"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          aria-hidden="true"
        >
          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-300" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <pre className="overflow-hidden rounded-lg bg-black/35 p-6 text-sm leading-7 text-slate-200">
              <code>{`const engineer = {
  name: 'Lorran Henrique',
  focus: ['backend', 'frontend', 'android'],
  mindset: 'clean architecture',
  delivers: 'real product value'
};`}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
