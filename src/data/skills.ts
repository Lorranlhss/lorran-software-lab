import {
  Binary,
  Braces,
  Code2,
  Database,
  GraduationCap,
  Network,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend',
    icon: Server,
    skills: ['Java', 'Spring Boot', 'Node.js', 'Express', 'REST APIs', 'JWT', 'Clean Architecture'],
  },
  {
    title: 'Frontend',
    icon: Code2,
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'TailwindCSS', 'Vite'],
  },
  {
    title: 'Mobile',
    icon: Smartphone,
    skills: ['Android Studio', 'Java', 'XML', 'Firebase', 'Material Design', 'MVVM'],
  },
  {
    title: 'Banco de Dados',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'SQLite', 'Firebase Realtime Database'],
  },
  {
    title: 'DevOps e Ferramentas',
    icon: Workflow,
    skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Netlify', 'Linux', 'VS Code', 'IntelliJ IDEA'],
  },
  {
    title: 'Infraestrutura e Redes',
    icon: Network,
    skills: [
      'Redes de Computadores',
      'Windows Server',
      'Linux Server',
      'Suporte de TI',
      'Segurança da Informação',
      'Active Directory',
      'Cabeamento',
      'Monitoramento',
    ],
  },
];

export const architecturePractices = [
  { label: 'Clean Code', icon: Braces },
  { label: 'SOLID', icon: Binary },
  { label: 'Clean Architecture', icon: Workflow },
  { label: 'MVC', icon: Code2 },
  { label: 'MVVM', icon: Smartphone },
  { label: 'Repository Pattern', icon: Database },
  { label: 'DTOs', icon: Braces },
  { label: 'Use Cases', icon: Workflow },
  { label: 'Services', icon: Server },
  { label: 'Testes automatizados', icon: ShieldCheck },
  { label: 'Documentação técnica', icon: GraduationCap },
  { label: 'Versionamento com Git', icon: Code2 },
  { label: 'Separação de responsabilidades', icon: Workflow },
  { label: 'Segurança', icon: ShieldCheck },
  { label: 'Escalabilidade', icon: Server },
];

export const differentials = [
  'Desenvolvimento Full Stack',
  'Desenvolvimento Mobile Android',
  'Backend com Java e Spring Boot',
  'Infraestrutura e Redes',
  'Suporte de TI',
  'Segurança da Informação',
  'Ensino de Programação',
  'Visão de Produto',
  'Resolução de Problemas Reais',
  'Documentação e Organização',
];
