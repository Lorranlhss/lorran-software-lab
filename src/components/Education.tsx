import { motion } from 'framer-motion';
import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="formacao" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Formação"
          title="Base acadêmica com prática aplicada."
          description="Engenharia da Computação como fundação para projetar software, entender infraestrutura e comunicar decisões técnicas com maturidade."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: 'Engenharia da Computação', text: 'Formação orientada a software, sistemas, redes, arquitetura e resolução de problemas.', icon: GraduationCap },
            { title: 'Projetos reais', text: 'Aplicações web, Android, APIs e soluções locais criadas com foco prático.', icon: Award },
            { title: 'Evolução contínua', text: 'Aprimoramento constante em arquitetura, produto, UI/UX, infraestrutura e ensino.', icon: Sparkles },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} className="glass-card p-7" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <Icon className="text-violetx" size={28} />
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
