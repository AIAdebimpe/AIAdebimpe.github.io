import type { ResearchItem } from '../types/portfolio'

export const research: ResearchItem[] = [
  {
    id: 'ostwald-ripening',
    title: 'Ostwald Ripening in Porous Media',
    description:
      'Investigating the long-term evolution of trapped gas ' +
      'through pore-scale modelling, with implications for ' +
      'capillary trapping and geological gas storage.',
    category: 'Computational Research',
    technologies: [
      'Python',
      'Pore-Network Modelling',
      'Mass Transfer',
      'Multiphase Flow',
    ],
    publicationUrl:
      'https://doi.org/10.1103/PhysRevE.110.035105',
    featured: true,
  },
  {
    id: 'transient-ostwald-ripening',
    title: 'Time-Dependent Pore-Scale Modelling',
    description:
      'Developing transient numerical models to investigate ' +
      'gas redistribution, capillary heterogeneity and ' +
      'mass-transfer processes in realistic porous media.',
    category: 'Numerical Simulation',
    technologies: [
      'Python',
      'Numerical Methods',
      'Scientific Computing',
      'Transport Processes',
    ],
    featured: true,
  },
]