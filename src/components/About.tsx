import { motion } from 'framer-motion';
import { Brain, Cpu, Layers3 } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const pillars = [
  { title: 'Visão técnica', icon: Cpu, text: 'Decisões orientadas por arquitetura, manutenção e impacto real no usuário.' },
  { title: 'Mentalidade de engenharia', icon: Layers3, text: 'Organização, separação de responsabilidades e evolução sustentável do produto.' },
  { title: 'Aprendizado contínuo', icon: Brain, text: 'Curiosidade prática para aprender, ensinar e transformar conhecimento em entrega.' },
];

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Engenharia, produto e operação caminhando juntos."
          description="Lorran é Engenheiro da Computação e desenvolvedor com experiência em backend, frontend, mobile, infraestrutura, redes, suporte de TI e ensino de programação."
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_.82fr]">
          <motion.div className="glass-card p-7 md:p-10" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-lg leading-9 text-slate-300">
              Minha atuação combina criação de software, compreensão de infraestrutura e experiência com pessoas. Essa base permite resolver problemas reais com uma visão completa: do banco de dados à interface, do aplicativo mobile ao ambiente de rede, da documentação ao suporte depois da entrega.
            </p>
            <p className="mt-6 text-lg leading-9 text-slate-300">
              Trabalho com organização, código limpo, aprendizado contínuo e paixão por tecnologia. Também levo a experiência de professor de programação para a prática profissional: transformar assuntos complexos em soluções claras, úteis e bem estruturadas.
            </p>
          </motion.div>
          <div className="grid gap-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.article key={pillar.title} className="glass-card p-6" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}>
                  <Icon className="mb-4 text-cyanx" size={28} />
                  <h3 className="font-display text-xl font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{pillar.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
