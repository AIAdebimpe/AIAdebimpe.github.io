import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    id: 'pore-network-simulator',
    title: 'Pore-Network Simulation',
    description:
      'Scientific software for modelling multiphase flow ' +
      'and transport processes in porous media.',
    category: 'Scientific Software',
    technologies: [
      'Python',
      'NumPy',
      'Numerical Simulation',
    ],
    featured: true,
  },
  {
    id: 'enterprise-applications',
    title: 'Enterprise Web Applications',
    description:
      'Full-stack development contributions to HRM, CRM, ' +
      'learning management and case management applications.',
    category: 'Full-Stack Development',
    technologies: [
      'React',
      'TypeScript',
      'FastAPI',
      'Node.js',
      'PostgreSQL',
    ],
    featured: true,
  },
  {
    id: 'professional-portfolio',
    title: 'Professional Portfolio',
    description:
      'A responsive portfolio website built with modern ' +
      'frontend technologies and designed for automated deployment.',
    category: 'Frontend Development',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'GitHub Actions',
    ],
    featured: true,
  },
]