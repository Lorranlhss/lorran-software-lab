import { skillGroups } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { SkillCard } from './SkillCard';

export function Skills() {
  return (
    <section id="habilidades" className="section bg-white/[0.02]">
      <div className="container">
        <SectionHeading
          eyebrow="Stack principal"
          title="Tecnologias organizadas para entregar produto de ponta a ponta."
          description="Backend, frontend, mobile, dados, DevOps e infraestrutura trabalhando como um ecossistema único."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
