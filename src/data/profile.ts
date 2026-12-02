import type {
  ProfessionalProfile,
  Highlight,
} from '../types/portfolio'

export const profile: ProfessionalProfile = {
  name: 'A. I. Adebimpe',

  title: 'Research Scientist & Software Engineer',

  tagline: 'Bridging Scientific Discovery and Software Innovation',

  summary:
    'I combine computational modelling, scientific computing ' +
    'and software engineering to solve complex scientific ' +
    'and industrial problems. My interests span porous media, ' +
    'multiphase flow, numerical simulation and the development ' +
    'of scalable software applications.',

  github: 'https://github.com/AIAdebimpe',

  linkedin: 'https://www.linkedin.com/in/ademola-i-adebimpe-phd-researcher',

  image: `${import.meta.env.BASE_URL}images/profile_pix.webp`,
  imageAlt: 'Professional profile portrait',
}

export const highlights: Highlight[] = [
  {
    value: 'PhD',
    label: 'Imperial College London',
  },
  {
    value: '10+ Years',
    label: 'Teaching Experience',
  },
  {
    value: 'Peer-Reviewed',
    label: 'Scientific Research',
  },
  {
    value: 'Full-Stack',
    label: 'Software Development',
  },
]