import { motion } from 'framer-motion';
import type { SkillGroup } from '../data/skills';

type SkillCardProps = {
  group: SkillGroup;
  index: number;
};

export function SkillCard({ group, index }: SkillCardProps) {
  const Icon = group.icon;

  return (
    <motion.article
      className="glass-card p-6"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-lg border border-cyan-300/20 bg-cyan-300/10 text-cyanx">
          <Icon size={22} />
        </span>
        <h3 className="font-display text-xl font-semibold text-white">{group.title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span key={skill} className="tech-pill">
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
