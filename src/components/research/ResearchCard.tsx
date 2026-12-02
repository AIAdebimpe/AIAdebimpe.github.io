import { ExternalLink } from 'lucide-react'

import type { ResearchItem } from '../../types/portfolio'
import TechnologyTags from '../ui/TechnologyTags'

interface ResearchCardProps {
  research: ResearchItem
}

export default function ResearchCard({
  research,
}: ResearchCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-border bg-white">

      {research.image && (
        <img
          src={research.image}
          alt={`Illustration of ${research.title}`}
          className="h-64 w-full object-contain"
          loading="lazy"
        />
      )}

      <div className="p-6 md:p-8">

        <div className="flex flex-wrap items-center gap-3">

          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {research.category}
          </span>

          {research.status && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                research.status === 'Completed'
                  ? 'bg-green-50 text-green-700'
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              {research.status}
            </span>
          )}

        </div>

        <h3 className="mt-4 text-2xl font-bold md:text-3xl">
          {research.title}
        </h3>

        <p className="mt-4 leading-relaxed text-secondary">
          {research.description}
        </p>

        {research.objective && (
          <div className="mt-8">
            <h4 className="font-bold">
              Research Objective
            </h4>

            <p className="mt-3 leading-relaxed text-secondary">
              {research.objective}
            </p>
          </div>
        )}

        <div className="mt-8 grid gap-8 md:grid-cols-2">

          {research.methodology && (
            <div>
              <h4 className="font-bold">
                Methodology
              </h4>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                {research.methodology.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {research.findings && (
            <div>
              <h4 className="font-bold">
                Key Findings
              </h4>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                {research.findings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {research.applications && (
          <div className="mt-8">
            <h4 className="mb-3 font-bold">
              Engineering Applications
            </h4>

            <TechnologyTags
              technologies={research.applications}
            />
          </div>
        )}

        <div className="mt-8 border-t border-border pt-6">
          <TechnologyTags
            technologies={research.technologies}
          />
        </div>

        {research.publicationUrl && (
          <a
            href={research.publicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            Read Publication
            <ExternalLink size={16} />
          </a>
        )}

      </div>
    </article>
  )
}