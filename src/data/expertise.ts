import type { Expertise } from '../types/portfolio'

export const expertise: Expertise[] = [
  {
    id: 'research',
    title: 'Scientific Research',
    description:
      'Investigating complex physical processes in porous media ' +
      'with applications in energy and environmental systems.',
    skills: [
      'Multiphase Flow',
      'Porous Media',
      'CO₂ Storage',
      'Hydrogen Storage',
      'Transport Processes',
    ],
  },
  {
    id: 'modelling',
    title: 'Computational Modelling',
    description:
      'Developing numerical models and computational algorithms ' +
      'to investigate complex scientific and engineering problems.',
    skills: [
      'Python',
      'Numerical Methods',
      'Pore-Network Modelling',
      'Scientific Computing',
      'Data Analysis',
    ],
  },
  {
    id: 'software',
    title: 'Software Engineering',
    description:
      'Developing maintainable software applications, REST APIs ' +
      'and database-driven systems using modern technologies.',
    skills: [
      'React',
      'TypeScript',
      'FastAPI',
      'Node.js',
      'PostgreSQL',
      'Git',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Technologies',
    description:
      'Exploring artificial intelligence and machine learning ' +
      'for scientific discovery and engineering applications.',
    skills: [
      'Machine Learning',
      'AI Integration',
      'Scientific Automation',
      'C# / .NET',
    ],
  },
]