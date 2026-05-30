import { motion } from 'framer-motion';
import { BookOpenCheck, ClipboardCheck, Code, GraduationCap } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const teachingItems = [
  { title: 'Aulas práticas', text: 'Conteúdos planejados para fazer o aluno construir, testar e entender o caminho.', icon: BookOpenCheck },
  { title: 'Desafios e provas', text: 'Exercícios, avaliações práticas e progressão técnica com critérios claros.', icon: ClipboardCheck },
  { title: 'Java para iniciantes', text: 'Ensino de lógica, orientação a objetos e construção de projetos reais em sala.', icon: Code },
  { title: 'Clareza didática', text: 'Capacidade de explicar assuntos complexos de forma simples, útil e memorável.', icon: GraduationCap },
];

export function Teaching() {
  return (
    <section id="ensino" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Experiência como professor"
          title="Ensinar programação também é projetar experiências."
          description="Lorran cria aulas práticas, desafios, provas e projetos que ajudam alunos iniciantes a saírem da teoria para a construção real."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {teachingItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.title} className="glass-card p-6" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}>
                <Icon className="text-goldx" size={28} />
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
