
import { useState } from 'react'
import {
  BookOpen,
  ExternalLink,
  Copy,
  Check,
  FileText,
} from 'lucide-react'

import type { Publication } from '../../types/portfolio'
import TechnologyTags from '../ui/TechnologyTags'

interface PublicationCardProps {
  publication: Publication
}

const PORTFOLIO_AUTHOR = 'A. I. Adebimpe'

export default function PublicationCard({
  publication,
}: PublicationCardProps) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  const publicationUrl =
    publication.url ||
    (publication.doi
      ? `https://doi.org/${publication.doi}`
      : undefined)

  const volumeAndIssue = publication.volume
    ? `${publication.volume}${publication.issue ? `(${publication.issue})` : ''
    }`
    : ''

  const publicationDetails = [
    publication.journal || publication.institution,
    volumeAndIssue,
    publication.articleNumber || publication.pages,
  ]
    .filter(Boolean)
    .join(', ')

  const citation = [
    `${publication.authors.join(', ')} (${publication.year}).`,
    `${publication.title}.`,
    publicationDetails ? `${publicationDetails}.` : '',
    publication.doi
      ? `https://doi.org/${publication.doi}`
      : publicationUrl || '',
  ]
    .filter(Boolean)
    .join(' ')

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(citation)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <article className="rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-md md:p-8">

      {/* Publication metadata */}

      <div className="flex flex-wrap items-center gap-3">

        <BookOpen
          size={22}
          className="text-accent"
          aria-hidden="true"
        />

        <span className="text-xs font-semibold uppercase tracking-wider text-accent">
          {publication.type}
        </span>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-secondary">
          {publication.status}
        </span>

        {publication.openAccess && (
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            Open Access
          </span>
        )}

        <span className="ml-auto text-sm font-semibold text-secondary">
          {publication.year}
        </span>

      </div>

      {/* Publication title */}

      <h3 className="mt-5 text-xl font-bold leading-snug md:text-2xl">
        {publication.title}
      </h3>

      {/* Author list */}

      <p className="mt-4 text-sm leading-relaxed text-secondary">
        {publication.authors.map((author, index) => (
          <span key={`${author}-${index}`}>

            <span
              className={
                author === PORTFOLIO_AUTHOR
                  ? 'font-bold text-primary'
                  : undefined
              }
            >
              {author}
            </span>

            {index < publication.authors.length - 1 && ', '}

          </span>
        ))}
      </p>

      {/* Bibliographic information */}

      {publicationDetails && (
        <p className="mt-3 font-semibold italic">
          {publicationDetails}
        </p>
      )}

      {/* DOI */}

      {publication.doi && (
        <p className="mt-2 break-all text-sm text-secondary">
          DOI:{' '}
          <a
            href={`https://doi.org/${publication.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            {publication.doi}
          </a>
        </p>
      )}

      {/* Research summary */}

      {publication.abstract && (
        <p className="mt-5 leading-relaxed text-secondary">
          {publication.abstract}
        </p>
      )}

      {/* Research keywords */}

      {publication.keywords.length > 0 && (
        <div className="mt-5">
          <TechnologyTags
            technologies={publication.keywords}
          />
        </div>
      )}

      {/* Publication actions */}

      <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">

        {publicationUrl && (
          <a
            href={publicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Read Publication
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}

        {publication.repositoryUrl && (
          <a
            href={publication.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100"
          >
            <BookOpen size={16} aria-hidden="true" />
            Repository
          </a>
        )}

        {publication.pdfUrl && (
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100"
          >
            <FileText size={16} aria-hidden="true" />
            View PDF
          </a>
        )}

        <button
          type="button"
          onClick={copyCitation}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100"
        >
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}

          {copied ? 'Citation Copied' : 'Copy Citation'}
        </button>

      </div>

      {/* Clipboard feedback */}

      <p
        role="status"
        className={
          copied || copyError
            ? 'mt-3 text-sm text-secondary'
            : 'sr-only'
        }
      >
        {copyError
          ? 'Unable to copy citation. Please copy the citation below.'
          : copied
            ? 'Citation copied to clipboard.'
            : ''}
      </p>

      {copyError && (
        <p className="mt-2 select-all rounded-lg bg-slate-50 p-3 text-sm text-secondary">
          {citation}
        </p>
      )}

    </article>
  )
}
