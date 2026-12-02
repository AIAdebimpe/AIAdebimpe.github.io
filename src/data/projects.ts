
import type { Project } from '../types/portfolio'

export const projects: Project[] = [
  {
    id: 'pnflowpy',

    title: 'pnflowPy — Multiphase Flow Simulator',

    description:
      'Python-based pore-network simulator for modelling quasi-static ' +
      'multiphase displacement, capillary pressure, relative permeability ' +
      'and fluid trapping in porous media.',

    category: 'Scientific Computing',

    role: 'Computational Scientist and Scientific Software Developer',

    objective:
      'Develop computational capabilities for predicting pore-scale ' +
      'fluid displacement and macroscopic multiphase transport properties.',

    contributions: [
      'Developed Python-based pore-network simulation capabilities.',
      'Implemented numerical algorithms for primary drainage and imbibition.',
      'Modelled pore-scale displacement mechanisms and wettability effects.',
      'Implemented fluid connectivity and trapping analysis.',
      'Computed saturation-dependent capillary pressure and relative permeability.',
      'Integrated pore-network geometry and numerical flow calculations.',
    ],

    outcomes: [
      'Provided a computational foundation for subsequent pore-network models.',
      'Enabled investigation of multiphase transport in geological porous media.',
      'Supported scientific research into subsurface fluid displacement.',
    ],

    technologies: [
      'Python',
      'NumPy',
      'Numerical Algorithms',
      'Scientific Computing',
      'Pore-Network Modelling',
      'Multiphase Flow',
    ],

    githubUrl:
      'https://github.com/ImperialCollegeLondon/pnflowPy',

    visibility: 'Public',
    featured: true,
  },

  {
    id: 'percolation-without-trapping',

    title: 'Percolation Without Trapping (PNT)',

    description:
      'A quasi-static pore-network simulator for investigating the ' +
      'equilibrium effects of Ostwald ripening on multiphase displacement, ' +
      'capillary trapping and fluid transport in porous media.',

    category: 'Scientific Computing',

    role: 'Computational Scientist and Scientific Software Developer',

    objective:
      'Develop a physics-based computational framework for predicting ' +
      'equilibrium fluid redistribution and its influence on ' +
      'macroscopic multiphase flow properties.',

    contributions: [
      'Developed a percolation-without-trapping model extending pnflowPy.',
      'Modified quasi-static drainage and imbibition algorithms.',
      'Implemented equilibrium Ostwald ripening mechanisms.',
      'Modelled fluid redistribution and changes in capillary trapping.',
      'Computed saturation-dependent capillary pressure and relative permeability.',
      'Investigated differences between conventional trapping and equilibrium fluid configurations.',
    ],

    outcomes: [
      'Supported a peer-reviewed publication in Physical Review E.',
      'Established a computational framework for equilibrium Ostwald ripening.',
      'Demonstrated that conventional measurements can overestimate long-term capillary trapping under the investigated conditions.',
      'Made research software publicly accessible through Imperial College London’s GitHub organisation.',
    ],

    technologies: [
      'Python',
      'NumPy',
      'Numerical Modelling',
      'Percolation Theory',
      'Capillary Trapping',
      'Pore-Network Modelling',
    ],

    githubUrl:
      'https://github.com/ImperialCollegeLondon/percolation_without_trapping',

    publicationUrl:
      'https://doi.org/10.1103/PhysRevE.110.035105',

    visibility: 'Public',
    status: 'Completed',
    featured: true,
  },

  {
    id: 'ost-ripening',

    title: 'OstRipening — Transient Ostwald Ripening Simulator',

    description:
      'Time-dependent pore-network simulation framework for modelling ' +
      'Ostwald ripening, diffusive mass transfer and long-term fluid ' +
      'redistribution in porous media.',

    category: 'Scientific Computing',

    role: 'Computational Scientist and Scientific Software Developer',

    objective:
      'Predict the temporal evolution of disconnected gas clusters ' +
      'and investigate long-term fluid trapping in geological porous media.',

    contributions: [
      'Developed time-dependent pore-network modelling algorithms.',
      'Implemented transient diffusive mass transfer between gas clusters.',
      'Integrated capillary pressure heterogeneity and realistic throat geometry.',
      'Modelled gas cluster growth, shrinkage and dissolution.',
      'Implemented fluid redistribution and cluster evolution algorithms.',
      'Investigated long-term changes in fluid configurations.',
    ],

    outcomes: [
      'Supported a peer-reviewed publication in Physical Review E.',
      'Extended equilibrium Ostwald ripening research to time-dependent modelling.',
      'Enabled investigation of fluid redistribution over extended timescales.',
      'Provided predictive modelling capabilities relevant to geological gas storage.',
    ],

    technologies: [
      'Python',
      'NumPy',
      'Transient Numerical Modelling',
      'Mass Transfer',
      'Scientific Computing',
      'Pore-Network Modelling',
      'Multiphase Flow',
    ],

    githubUrl:
      'https://github.com/ImperialCollegeLondon/ostripening',

    publicationUrl:
      'https://doi.org/10.1103/kbb7-wbln',

    visibility: 'Public',
    status: 'Completed',
    featured: true,
  },

  {
    id: 'contact-angle-calibration',

    title: 'AI-Assisted Contact Angle Calibration',

    description:
      'Physics-informed inverse modelling framework for estimating ' +
      'intrinsic contact angles from multiphase flow simulation ' +
      'and experimental observations.',

    category: 'AI & Scientific Computing',

    role: 'Research Software Developer',

    objective:
      'Automate contact angle calibration by combining numerical ' +
      'simulation with optimisation and data-driven techniques.',

    contributions: [
      'Formulated the contact angle inverse problem.',
      'Identified physics-based calibration constraints.',
      'Defined saturation and fluid occupancy comparison metrics.',
      'Designed a simulation-driven optimisation workflow.',
    ],

    technologies: [
      'Python',
      'Numerical Optimisation',
      'Inverse Modelling',
      'Scientific Computing',
      'Physics-Based Modelling',
    ],

    status: 'In Progress',
    featured: false,
  },

  {
    id: 'enterprise-hrm-crm',

    title: 'Enterprise HRM & CRM Platform',

    description:
      'Full-stack development contributions to an enterprise ' +
      'human resource and customer relationship management platform.',

    category: 'Full-Stack Development',

    role: 'Full-Stack Software Developer',

    objective:
      'Improve enterprise application functionality, reliability ' +
      'and business process automation.',

    contributions: [
      'Developed REST API functionality using FastAPI.',
      'Implemented automated goal deadline notifications.',
      'Designed notification delivery deduplication mechanisms.',
      'Improved tenant-aware notification retrieval.',
      'Implemented frontend functionality using React and TypeScript.',
      'Contributed to database migrations and integration testing.',
    ],

    outcomes: [
      'Improved automated notification workflows.',
      'Implemented safeguards against duplicate notification delivery.',
      'Enhanced application functionality and maintainability.',
    ],

    technologies: [
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Tortoise ORM',
      'AWS SES',
      'Git',
    ],

    visibility: 'Proprietary',
    featured: true,
  },

  {
    id: 'learning-management-system',

    title: 'Learning Management System',

    description:
      'Full-stack development contributions to a web-based ' +
      'learning management platform supporting educational workflows.',

    category: 'Full-Stack Development',

    role: 'Full-Stack Software Developer',

    contributions: [
      'Implemented privacy and terms acknowledgement functionality.',
      'Improved recurring calendar event functionality.',
      'Developed and maintained frontend and backend features.',
      'Investigated defects across the user interface, API and database.',
      'Contributed to API documentation and testing.',
    ],

    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'MongoDB',
      'AWS S3',
      'REST APIs',
      'Git',
    ],

    visibility: 'Proprietary',
    featured: false,
  },

  {
    id: 'complaint-management-platform',

    title: 'Complaint Management Platform',

    description:
      'Web application supporting complaint resolution, ' +
      'case management and role-based operational workflows.',

    category: 'Full-Stack Development',

    role: 'Full-Stack Software Developer',

    contributions: [
      'Investigated frontend and backend integration defects.',
      'Improved role-based authorisation logic.',
      'Resolved mediator retrieval and access-control issues.',
      'Implemented database query improvements using Prisma.',
      'Performed end-to-end functional verification.',
    ],

    technologies: [
      'React',
      'Node.js',
      'Prisma',
      'PostgreSQL',
      'REST APIs',
      'Role-Based Access Control',
    ],

    visibility: 'Proprietary',
    featured: false,
  },

  {
    id: 'professional-portfolio',

    title: 'Professional Portfolio Website',

    description:
      'Responsive professional portfolio showcasing scientific ' +
      'research, publications and software engineering projects.',

    category: 'Frontend Development',

    role: 'Software Developer',

    contributions: [
      'Designed a modular React application architecture.',
      'Implemented reusable TypeScript components.',
      'Developed responsive layouts using Tailwind CSS.',
      'Implemented publication search and filtering.',
      'Integrated ORCID and DOI-based publication links.',
    ],

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Git',
    ],

    status: 'In Progress',
    featured: false,
  },
]
