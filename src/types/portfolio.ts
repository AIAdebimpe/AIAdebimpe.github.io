export interface ProfessionalProfile {
  name: string
  title: string
  tagline: string
  summary: string
  github: string
  linkedin?: string
  googleScholar?: string
  orcid?: string
  image?: string
  imageAlt?: string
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

  objective?: string
  methodology?: string[]
  findings?: string[]
  applications?: string[]
  image?: string
  status?: 'Completed' | 'Ongoing'
}

export interface Project {
  id: string
  title: string
  description: string
  category: string
  technologies: string[]

  role?: string
  objective?: string
  contributions?: string[]
  outcomes?: string[]

  image?: string
  githubUrl?: string
  liveUrl?: string
  documentationUrl?: string
  publicationUrl?: string

  status?: 'Completed' | 'In Progress' | 'Maintained'

  visibility?: 'Public' | 'Private' | 'Proprietary'

  featured: boolean
}

export interface ResearchInterest {
  id: string
  title: string
  description: string
}

export interface Publication {
  id: string
  title: string
  authors: string[]
  year: number

  journal?: string
  publisher?: string
  institution?: string

  volume?: string
  issue?: string
  pages?: string
  articleNumber?: string

  publicationDate?: string
  doi?: string
  url?: string
  pdfUrl?: string
  repositoryUrl?: string

  abstract?: string
  keywords: string[]

  openAccess?: boolean
  featured?: boolean

  type:
    | 'Journal Article'
    | 'Conference Paper'
    | 'Preprint'
    | 'Doctoral Thesis'
    | 'Masters Thesis'
    | 'Book Chapter'

  status:
    | 'Published'
    | 'Accepted'
    | 'Under Review'
    | 'In Preparation'

  orcidPutCode?: number
  source?: 'Manual' | 'ORCID' | 'Crossref'
}

export interface Conference {
  id: string
  name: string
  year: number
  location?: string
  presentationTitle?: string
  presentationType: 'Oral' | 'Poster' | 'Invited Talk'
  status?: 'Presented' | 'Accepted' | 'Invited'
  url?: string
}

export interface TeachingModule {
  title: string
  level: 'Undergraduate' | 'Postgraduate' | 'Both'
  description?: string
}

export interface TeachingExperience {
  id: string
  institution: string
  department?: string
  role: string
  location?: string
  period?: string
  description: string
  modules: TeachingModule[]
  responsibilities: string[]
  achievements?: string[]
  methodologies?: string[]
  institutionUrl?: string
}

export interface TeachingArea {
  id: string
  title: string
  description: string
  topics: string[]
}

export interface TeachingPrinciple {
  id: string
  title: string
  description: string
}

export interface MentorshipArea {
  id: string
  title: string
  description: string
}