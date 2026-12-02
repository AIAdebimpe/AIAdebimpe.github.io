import type {
    ResearchItem,
    ResearchInterest,
} from '../types/portfolio'

export const researchInterests: ResearchInterest[] = [
    {
        id: 'multiphase-flow',
        title: 'Multiphase Flow in Porous Media',
        description:
            'Investigating fluid displacement, phase connectivity, ' +
            'capillary trapping and fluid intermittency in complex ' +
            'porous structures.',
    },
    {
        id: 'pore-scale',
        title: 'Pore-Scale Modelling',
        description:
            'Developing physics-based computational models to ' +
            'understand pore-scale mechanisms and their influence ' +
            'on macroscopic transport properties.',
    },
    {
        id: 'mass-transfer',
        title: 'Mass Transfer and Ostwald Ripening',
        description:
            'Investigating diffusion-driven mass redistribution, ' +
            'capillary equilibrium and the long-term evolution ' +
            'of disconnected fluid phases.',
    },
    {
        id: 'gas-storage',
        title: 'Geological Gas Storage',
        description:
            'Exploring the implications of pore-scale transport ' +
            'processes for geological carbon sequestration and ' +
            'underground hydrogen storage.',
    },
    {
        id: 'scientific-computing',
        title: 'Scientific Computing',
        description:
            'Developing numerical algorithms and computational ' +
            'frameworks for solving complex engineering problems.',
    },
    {
        id: 'machine-learning',
        title: 'AI-Assisted Scientific Modelling',
        description:
            'Exploring machine learning, inverse modelling and ' +
            'data-driven parameter estimation for physical systems.',
    },
]

export const research: ResearchItem[] = [
    {
        id: 'ostwald-ripening',
        title: 'Ostwald Ripening and Capillary Trapping',
        category: 'Computational Research',

        description:
            'Pore-scale investigation of the long-term evolution ' +
            'of disconnected gas phases through diffusion-driven ' +
            'mass transfer in porous media.',

        objective:
            'Determine how Ostwald ripening influences residual ' +
            'gas saturation, phase connectivity and long-term ' +
            'capillary trapping.',

        methodology: [
            'Image-derived pore-network modelling',
            'Capillary equilibrium calculations',
            'Diffusion-driven mass redistribution',
            'Comparison with percolation models',
        ],

        findings: [
            'Long-term Ostwald ripening exhibits behaviour consistent with percolation without trapping.',
            'Conventional residual trapping estimates may overestimate long-term trapping by approximately 20–25% under the investigated conditions.',
        ],

        applications: [
            'Geological CO₂ storage',
            'Underground hydrogen storage',
            'Multiphase transport modelling',
        ],

        technologies: [
            'Python',
            'Pore-Network Modelling',
            'Numerical Methods',
            'Multiphase Flow',
        ],

        publicationUrl:
            'https://doi.org/10.1103/PhysRevE.110.035105',

        status: 'Completed',
        featured: true,
    },

    {
        id: 'transient-ostwald-ripening',
        title: 'Time-Dependent Modelling of Ostwald Ripening',
        category: 'Numerical Simulation',

        description:
            'Development of a transient pore-scale modelling ' +
            'framework incorporating mass transfer, capillary ' +
            'heterogeneity and realistic pore-throat geometry.',

        objective:
            'Predict the temporal evolution of disconnected gas ' +
            'clusters and investigate the physical mechanisms ' +
            'governing mass redistribution.',

        methodology: [
            'Transient mass-transfer modelling',
            'Image-derived sandstone pore networks',
            'Capillary pressure calculations',
            'Time-dependent ganglion tracking',
        ],

        findings: [
            'Gas-cluster shrinkage and disappearance dominate long-term redistribution in the investigated simulations.',
            'Early-stage growth and occasional reconnection of disconnected gas clusters can occur.',
        ],

        applications: [
            'Long-term gas storage assessment',
            'Multiphase transport prediction',
            'Scientific simulation software',
        ],

        technologies: [
            'Python',
            'Scientific Computing',
            'Mass Transfer',
            'Numerical Simulation',
        ],

        status: 'Ongoing',
        featured: true,
    },

    {
        id: 'contact-angle-calibration',
        title: 'AI-Assisted Contact Angle Calibration',
        category: 'Inverse Modelling',

        description:
            'Exploring computational approaches for estimating ' +
            'intrinsic contact angles from multiphase-flow ' +
            'simulation outputs and experimental observations.',

        objective:
            'Develop a physics-informed calibration framework ' +
            'for predicting intrinsic contact angle in porous media.',

        methodology: [
            'Physics-based imbibition simulation',
            'Saturation and fluid occupancy analysis',
            'Capillary pressure comparison',
            'Data-driven parameter estimation',
        ],

        applications: [
            'Wettability characterisation',
            'Multiphase-flow model calibration',
            'Scientific machine learning',
        ],

        technologies: [
            'Python',
            'Inverse Modelling',
            'Optimisation',
            'Machine Learning',
        ],

        status: 'Ongoing',
        featured: false,
    },
]