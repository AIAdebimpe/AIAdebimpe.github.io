export interface ProfessionalProfile {
  name: string
  title: string
  tagline: string
  summary: string
  github: string
  linkedin?: string
  googleScholar?: string
  orcid?: string
}

export interface Highlight {
  value: string
  label: string
}

export interface Expertise {
  id: string
  title: string
  description: string
  skills: string[]
}

export interface ResearchItem {
  id: string
  title: string
  description: string
  category: string
  technologies: string[]
  publicationUrl?: string
  featured: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
}