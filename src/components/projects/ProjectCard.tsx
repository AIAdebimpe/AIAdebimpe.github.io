
import { useState } from 'react'
import {
  Code2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Lock,
  BookOpen,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

import type { Project } from '../../types/portfolio'
import TechnologyTags from '../ui/TechnologyTags'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)

  const hasDetails = Boolean(
    project.objective ||
    project.contributions?.length ||
    project.outcomes?.length,
  )

  const detailsId = `${project.id}-details`

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-md">

      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-52 w-full border-b border-border object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-6">

        <div className="flex flex-wrap items-center gap-2">

          <Code2
            size={22}
            className="text-accent"
            aria-hidden="true"
          />

          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {project.category}
          </span>

          {project.status && (
            <span className="ml-auto rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-secondary">
              {project.status}
            </span>
          )}

        </div>

        <h3 className="mt-4 text-xl font-bold leading-snug">
          {project.title}
        </h3>

        {project.role && (
          <p className="mt-2 text-sm font-medium text-accent">
            {project.role}
          </p>
        )}

        <p className="mt-4 leading-relaxed text-secondary">
          {project.description}
        </p>

        <div className="mt-5">
          <TechnologyTags
            technologies={project.technologies}
          />
        </div>

        {hasDetails && (
          <div className="mt-6 border-t border-border pt-4">

            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded(!expanded)}
              className="flex w-full items-center justify-between gap-3 text-sm font-semibold text-accent"
            >
              {expanded
                ? 'Hide Project Details'
                : 'View Project Details'}

              {expanded
                ? <ChevronUp size={18} />
                : <ChevronDown size={18} />}
            </button>

            <div
              id={detailsId}
              hidden={!expanded}
              className="mt-5 space-y-5"
            >

              {project.objective && (
                <div>
                  <h4 className="font-semibold">
                    Project Objective
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {project.objective}
                  </p>
                </div>
              )}

              {Boolean(project.contributions?.length) && (
                <div>
                  <h4 className="font-semibold">
                    Key Contributions
                  </h4>

                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                    {project.contributions?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {Boolean(project.outcomes?.length) && (
                <div>
                  <h4 className="font-semibold">
                    Outcomes
                  </h4>

                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                    {project.outcomes?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          </div>
        )}

        <div className="mt-auto pt-6">

          <div className="flex flex-wrap gap-3 border-t border-border pt-5">

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
              >
                <FaGithub size={16} />
                Source Code
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Live Demo
                <ExternalLink size={16} />
              </a>
            )}

            {project.publicationUrl && (
              <a
                href={project.publicationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-slate-100"
              >
                <BookOpen size={16} />
                Related Publication
              </a>
            )}

            {project.documentationUrl && (
              <a
                href={project.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:bg-slate-100"
              >
                Documentation
                <ExternalLink size={16} />
              </a>
            )}

            {(project.visibility === 'Private' ||
              project.visibility === 'Proprietary') && (
              <span className="inline-flex items-center gap-2 text-xs font-medium text-secondary">
                <Lock size={14} />
                {project.visibility === 'Proprietary'
                  ? 'Proprietary Software'
                  : 'Private Repository'}
              </span>
            )}

          </div>

        </div>

      </div>

    </article>
  )
}
