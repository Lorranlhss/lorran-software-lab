import biomaAmazoniaImage from '../assets/projects/bioma-amazonia-app.png';
import lhsMarketImage from '../assets/projects/lhs-market.png';
import programmingChallengesImage from '../assets/projects/programming-challenges-lab.png';
import sistemaVotacaoImage from '../assets/projects/sistema-votacao-local.png';
import smartstoreApiImage from '../assets/projects/smartstore-api.png';
import yavehSabbaothImage from '../assets/projects/yaveh-sabbaoth-app.png';

export type Project = {
  name: string;
  type: string;
  description: string;
  problem: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  demoUrl: string;
  accent: string;
  image: string;
};

export const projects: Project[] = [
  {
    name: 'LHS Market',
    type: 'Supermercado Digital',
    description:
      'Plataforma de compras online com catálogo de produtos, carrinho, checkout, endereço de entrega e integração futura com WhatsApp.',
    problem:
      'Ajuda mercados locais a venderem online com uma jornada simples, organizada e preparada para operação real.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TailwindCSS'],
    highlights: ['Fluxo completo de compra', 'Arquitetura preparada para API', 'Experiência responsiva'],
    githubUrl: 'https://github.com/placeholder/lhs-market',
    demoUrl: 'https://placeholder.com/lhs-market',
    accent: 'from-cyan-400 to-blue-500',
    image: lhsMarketImage,
  },
  {
    name: 'Bioma da Amazônia App',
    type: 'Aplicativo Educacional Android',
    description:
      'Aplicativo mobile sobre fauna, flora e preservação do bioma amazônico, com autenticação e conteúdo educativo.',
    problem:
      'Transforma conteúdo ambiental em uma experiência mobile acessível para aprendizagem e conscientização.',
    technologies: ['Android Studio', 'Java', 'XML', 'Firebase'],
    highlights: ['Conteúdo educativo', 'Autenticação Firebase', 'Interface mobile nativa'],
    githubUrl: 'https://github.com/placeholder/bioma-amazonia-app',
    demoUrl: 'https://placeholder.com/bioma-amazonia',
    accent: 'from-emerald-400 to-cyan-500',
    image: biomaAmazoniaImage,
  },
  {
    name: 'Sistema de Votação Local',
    type: 'Sistema Web em Rede Local',
    description:
      'Sistema para votação em ambiente local, com controle de voto único por dispositivo e painel de resultados.',
    problem:
      'Organiza votações internas com baixa dependência de internet e controle operacional claro.',
    technologies: ['Java', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    highlights: ['Controle por dispositivo', 'Resultados em painel', 'Execução em rede local'],
    githubUrl: 'https://github.com/placeholder/sistema-votacao-local',
    demoUrl: 'https://placeholder.com/votacao-local',
    accent: 'from-violet-400 to-fuchsia-500',
    image: sistemaVotacaoImage,
  },
  {
    name: 'SmartStore API',
    type: 'API REST Profissional',
    description:
      'API backend para gestão de produtos, usuários e operações comerciais usando arquitetura limpa.',
    problem:
      'Entrega uma base backend escalável para operações comerciais com responsabilidades bem separadas.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Docker'],
    highlights: ['Clean Architecture', 'Migrations com Flyway', 'Containerização Docker'],
    githubUrl: 'https://github.com/placeholder/smartstore-api',
    demoUrl: 'https://placeholder.com/smartstore-api',
    accent: 'from-blue-400 to-indigo-500',
    image: smartstoreApiImage,
  },
  {
    name: 'Yaveh Sabbaoth App',
    type: 'Aplicativo para Igreja',
    description:
      'Aplicativo institucional para igreja com informações, eventos, conteúdos e comunicação com membros.',
    problem:
      'Centraliza comunicação, agenda e conteúdos institucionais em uma experiência mobile simples.',
    technologies: ['Android Studio', 'Java', 'Firebase'],
    highlights: ['Comunicação com membros', 'Eventos e conteúdos', 'Base Firebase'],
    githubUrl: 'https://github.com/placeholder/yaveh-sabbaoth-app',
    demoUrl: 'https://placeholder.com/yaveh-sabbaoth',
    accent: 'from-amber-300 to-orange-500',
    image: yavehSabbaothImage,
  },
  {
    name: 'Programming Challenges Lab',
    type: 'Plataforma Educacional',
    description:
      'Conjunto de desafios, provas práticas e exercícios para ensino de programação.',
    problem:
      'Apoia alunos iniciantes com prática guiada, avaliação objetiva e evolução por desafios.',
    technologies: ['Java', 'HTML', 'CSS', 'JavaScript'],
    highlights: ['Desafios progressivos', 'Provas práticas', 'Material de apoio ao ensino'],
    githubUrl: 'https://github.com/placeholder/programming-challenges-lab',
    demoUrl: 'https://placeholder.com/challenges-lab',
    accent: 'from-cyan-300 to-violet-500',
    image: programmingChallengesImage,
  },
];
