import { motion } from 'framer-motion';
import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react';
import { experiences, timeline } from '../data/experiences';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experiencia" className="section bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Experiência profissional"
          title="Desenvolvimento, suporte, redes, infraestrutura e ensino em uma base só."
          description="Uma trajetória construída na interseção entre software, operação técnica e formação de pessoas."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_.82fr]">
          <div className="grid gap-4">
            {experiences.map((experience, index) => (
              <motion.article key={experience.role} className="glass-card p-6" initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <div className="flex gap-4">
                  <BriefcaseBusiness className="mt-1 shrink-0 text-cyanx" size={24} />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{experience.role}</h3>
                    <p className="mt-2 leading-7 text-slate-300">{experience.summary}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <motion.div className="glass-card p-7 md:p-8" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 className="font-display text-2xl font-semibold text-white">Linha do tempo</h3>
            <div className="mt-8 space-y-5">
              {timeline.map((item, index) => (
                <div key={item} className="relative flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyanx">
                      <CheckCircle2 size={17} />
                    </span>
                    {index < timeline.length - 1 ? <span className="h-10 w-px bg-white/10" /> : null}
                  </div>
                  <p className="pt-1.5 font-medium text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
