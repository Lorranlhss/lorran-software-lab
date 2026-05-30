import { motion } from 'framer-motion';
import { architecturePractices, differentials } from '../data/skills';
import { SectionHeading } from './SectionHeading';

export function Architecture() {
  return (
    <section id="arquitetura" className="section bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Arquitetura e boas práticas"
          title="Software pensado para crescer sem perder clareza."
          description="Uma seção técnica para evidenciar domínio de engenharia: decisões limpas, responsabilidades explícitas, segurança, documentação e evolução."
        />
        <div className="grid gap-6 lg:grid-cols-[.95fr_1.05fr]">
          <motion.div className="glass-card p-7 md:p-9" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 className="font-display text-2xl font-semibold text-white">Mapa de engenharia</h3>
            <p className="mt-4 leading-8 text-slate-300">
              O foco não é apenas entregar telas ou endpoints. É construir sistemas compreensíveis, testáveis e preparados para manutenção, com camadas bem definidas e decisões técnicas documentadas.
            </p>
            <div className="mt-8 rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-5">
              <p className="font-mono text-sm leading-7 text-cyan-100">
                controller → use case → service → repository → database
                <br />
                interface → state → validation → API contract → feedback
              </p>
            </div>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {architecturePractices.map((practice, index) => {
              const Icon = practice.icon;
              return (
                <motion.div key={practice.label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.025 }}>
                  <Icon className="shrink-0 text-cyanx" size={19} />
                  <span className="text-sm font-semibold text-slate-100">{practice.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {differentials.map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-sm font-semibold leading-6 text-slate-100">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
