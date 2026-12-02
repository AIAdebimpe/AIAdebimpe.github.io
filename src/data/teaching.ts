
import type {
    Highlight,
    TeachingExperience,
    TeachingArea,
    TeachingPrinciple,
    MentorshipArea,
} from '../types/portfolio'

export const teachingHighlights: Highlight[] = [
    {
        value: '10+',
        label: 'Years of Teaching',
    },
    {
        value: '2',
        label: 'Academic Institutions',
    },
    {
        value: 'UG & PG',
        label: 'Teaching Levels',
    },
    {
        value: 'Research-led',
        label: 'Teaching Approach',
    },
]

export const teachingExperience: TeachingExperience[] = [
    {
        id: 'imperial-college-london',

        institution: 'Imperial College London',

        department: 'Earth Science and Engineering',

        role: 'Graduate Teaching Assistant',

        location: 'London, United Kingdom',

        description:
            'Supported undergraduate and postgraduate teaching through ' +
            'tutorials, computational exercises, engineering problem-solving ' +
            'and project-based learning in fluid flow and porous media.',

        modules: [
            {
                title: 'Hydrogeology and Fluid Flow',
                level: 'Undergraduate',
                description:
                    'Groundwater flow, porous media transport and applied ' +
                    'fluid mechanics.',
            },
            {
                title: 'Fluids and Fluid Flow in Porous Media',
                level: 'Postgraduate',
                description:
                    'Multiphase flow, capillary pressure, relative permeability ' +
                    'and computational modelling of subsurface processes.',
            },
        ],

        responsibilities: [
            'Facilitated tutorials and engineering problem-solving sessions.',
            'Supported students in applying theoretical concepts to practical problems.',
            'Provided guidance on numerical modelling and computational assignments.',
            'Supported group projects investigating long-term geological CO₂ injection.',
            'Guided individual computational projects on waterflooding and spontaneous imbibition.',
            'Provided technical feedback and academic learning support.',
        ],

        methodologies: [
            'Problem-Based Learning',
            'Computational Exercises',
            'Collaborative Learning',
            'Research-Informed Teaching',
            'Project-Based Learning',
        ],

        institutionUrl: 'https://www.imperial.ac.uk/',
    },

    {
        id: 'obafemi-awolowo-university',

        institution: 'Obafemi Awolowo University',

        department: 'Chemical Engineering',

        role: 'Lecturer II',

        location: 'Ile-Ife, Nigeria',

        period: '2016–2022',

        description:
            'Delivered chemical engineering education through lectures, ' +
            'tutorials, laboratory instruction, academic assessment ' +
            'and research project supervision.',

        modules: [
            {
                title: 'Material and Energy Balances',
                level: 'Undergraduate',
            },
            {
                title: 'Chemical Engineering Thermodynamics',
                level: 'Undergraduate',
            },
            {
                title: 'Fluid Mechanics',
                level: 'Undergraduate',
            },
            {
                title: 'Heat and Mass Transfer',
                level: 'Undergraduate',
            },
            {
                title: 'Chemical Reaction Engineering',
                level: 'Undergraduate',
            },
            {
                title: 'Transport Phenomena',
                level: 'Both',
            },
            {
                title: 'Numerical Methods',
                level: 'Undergraduate',
            },
            {
                title: 'Petroleum Production and Reservoir Technology',
                level: 'Undergraduate',
            },
        ],

        responsibilities: [
            'Delivered lectures and tutorials across core chemical engineering subjects.',
            'Developed teaching materials and engineering problem-solving exercises.',
            'Facilitated laboratory and practical learning activities.',
            'Designed and administered academic assessments.',
            'Supervised student research and engineering projects.',
            'Provided academic mentoring and individual learning support.',
            'Promoted inclusive and collaborative learning environments.',
        ],

        methodologies: [
            'Lectures',
            'Laboratory Instruction',
            'Problem-Based Learning',
            'Research Supervision',
            'Formative Assessment',
            'Student-Centred Learning',
        ],

        institutionUrl: 'https://oauife.edu.ng/',
    },
]

export const teachingAreas: TeachingArea[] = [
    {
        id: 'chemical-engineering',

        title: 'Chemical Engineering Fundamentals',

        description:
            'Developing a strong theoretical and practical foundation ' +
            'in chemical engineering principles.',

        topics: [
            'Material and Energy Balances',
            'Thermodynamics',
            'Reaction Engineering',
            'Process Engineering',
        ],
    },

    {
        id: 'transport-phenomena',

        title: 'Fluid Mechanics & Transport Phenomena',

        description:
            'Connecting conservation principles with engineering ' +
            'applications involving momentum, heat and mass transport.',

        topics: [
            'Fluid Mechanics',
            'Heat Transfer',
            'Mass Transfer',
            'Multiphase Flow',
            'Transport Phenomena',
        ],
    },

    {
        id: 'computational-modelling',

        title: 'Numerical Methods & Computational Modelling',

        description:
            'Developing computational problem-solving skills through ' +
            'numerical algorithms and engineering simulations.',

        topics: [
            'Numerical Methods',
            'Scientific Computing',
            'Python Programming',
            'Engineering Simulation',
            'Model Development',
        ],
    },

    {
        id: 'energy-engineering',

        title: 'Energy & Reservoir Engineering',

        description:
            'Applying engineering principles to subsurface energy ' +
            'systems and sustainable energy technologies.',

        topics: [
            'Reservoir Engineering',
            'Petroleum Production',
            'Porous Media Flow',
            'Geological CO₂ Storage',
            'Subsurface Energy Systems',
        ],
    },
]

export const teachingPrinciples: TeachingPrinciple[] = [
    {
        id: 'research-informed',

        title: 'Research-Informed Teaching',

        description:
            'Integrating contemporary scientific research and engineering ' +
            'developments into teaching to connect fundamental principles ' +
            'with emerging technological challenges.',
    },

    {
        id: 'problem-based',

        title: 'Problem-Based Learning',

        description:
            'Encouraging students to develop analytical reasoning and ' +
            'independent problem-solving skills through realistic ' +
            'scientific and engineering problems.',
    },

    {
        id: 'inclusive-learning',

        title: 'Inclusive & Student-Centred Learning',

        description:
            'Creating supportive learning environments that recognise ' +
            'different educational backgrounds, learning needs and ' +
            'levels of academic preparation.',
    },

    {
        id: 'computational-learning',

        title: 'Computational & Practical Learning',

        description:
            'Combining theoretical instruction with programming, ' +
            'numerical simulation, laboratory exercises and practical ' +
            'engineering applications.',
    },

    {
        id: 'feedback',

        title: 'Constructive Feedback',

        description:
            'Using assessment and constructive feedback to strengthen ' +
            'conceptual understanding, identify learning gaps and ' +
            'support continuous academic development.',
    },

    {
        id: 'independent-learning',

        title: 'Independent & Lifelong Learning',

        description:
            'Developing intellectual curiosity, critical thinking and ' +
            'independent learning capabilities that extend beyond ' +
            'the classroom.',
    },
]

export const mentorshipAreas: MentorshipArea[] = [
    {
        id: 'research-supervision',

        title: 'Research Project Supervision',

        description:
            'Guiding students through research problem formulation, ' +
            'literature review, methodology development, data analysis ' +
            'and scientific reporting.',
    },

    {
        id: 'computational-mentoring',

        title: 'Computational Skills Development',

        description:
            'Supporting students in developing programming, numerical ' +
            'modelling and scientific computing capabilities for ' +
            'engineering applications.',
    },

    {
        id: 'academic-support',

        title: 'Academic Mentoring',

        description:
            'Providing individual and group academic support to ' +
            'strengthen conceptual understanding, confidence and ' +
            'independent problem-solving abilities.',
    },

    {
        id: 'collaborative-projects',

        title: 'Collaborative Engineering Projects',

        description:
            'Supporting team-based engineering projects that develop ' +
            'technical communication, collaboration and the application ' +
            'of scientific principles to practical challenges.',
    },
]
