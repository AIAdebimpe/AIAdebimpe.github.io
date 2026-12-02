
import { useState } from 'react'
import { Search, ExternalLink } from 'lucide-react'

import { publications } from '../data/publications'
import { profile } from '../data/profile'

import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'
import PublicationCard from '../components/publications/PublicationCard'

const PORTFOLIO_AUTHOR = 'A. I. Adebimpe'

const publishedWorks = publications.filter(
  (publication) => publication.status === 'Published',
)

const statistics = [
  {
    value: publishedWorks.length,
    label: 'Published Works',
  },
  {
    value: publishedWorks.filter(
      (publication) => publication.type === 'Journal Article',
    ).length,
    label: 'Journal Articles',
  },
  {
    value: publishedWorks.filter(
      (publication) => publication.type === 'Book Chapter',
    ).length,
    label: 'Book Chapters',
  },
  {
    value: publishedWorks.filter(
      (publication) =>
        publication.authors[0] === PORTFOLIO_AUTHOR,
    ).length,
    label: 'First-Author Publications',
  },
]

const years = [
  ...new Set(publications.map((publication) => publication.year)),
].sort((a, b) => b - a)

const types = [
  ...new Set(publications.map((publication) => publication.type)),
].sort()

export default function Publications() {
  const [search, setSearch] = useState('')
  const [year, setYear] = useState('all')
  const [type, setType] = useState('all')

  const searchTerm = search.trim().toLowerCase()

  const filteredPublications = publications
    .filter((publication) => {
      const searchableContent = [
        publication.title,
        ...publication.authors,
        publication.journal,
        publication.institution,
        publication.doi,
        ...publication.keywords,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const matchesSearch =
        searchableContent.includes(searchTerm)

      const matchesYear =
        year === 'all' ||
        publication.year.toString() === year

      const matchesType =
        type === 'all' ||
        publication.type === type

      return matchesSearch && matchesYear && matchesType
    })
    .sort((a, b) => {
      const dateA = a.publicationDate ?? `${a.year}-01-01`
      const dateB = b.publicationDate ?? `${b.year}-01-01`

      return dateB.localeCompare(dateA)
    })

  function clearFilters() {
    setSearch('')
    setYear('all')
    setType('all')
  }

  return (
    <>
      <PageHeader
        label="Academic Contributions"
        title="Publications"
        description="Peer-reviewed research and scholarly contributions spanning computational modelling, porous media, chemical engineering and sustainable energy."
      />

      {/* Publication statistics */}

      <section className="border-b border-border bg-white py-10">
        <Container>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {statistics.map((statistic) => (
              <div
                key={statistic.label}
                className="rounded-xl border border-border bg-background p-6 text-center"
              >
                <p className="text-4xl font-bold text-accent">
                  {statistic.value}
                </p>

                <p className="mt-2 text-sm font-medium text-secondary">
                  {statistic.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Academic profiles */}

      {profile.orcid && (
        <section className="bg-white py-6">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-4">

              <p className="text-sm text-secondary">
                Explore my academic research profile and publication records.
              </p>

              <a
                href={profile.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-100"
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A6CE39] text-xs font-bold text-slate-900"
                >
                  iD
                </span>

                View ORCID Profile

                <ExternalLink
                  size={14}
                  aria-hidden="true"
                />
              </a>

            </div>
          </Container>
        </section>
      )}

      {/* Publications */}

      <section className="py-16">
        <Container>

          <SectionHeading
            title="Selected Publications"
            subtitle="Explore journal articles, book chapters and other scholarly contributions."
          />

          {/* Search and filters */}

          <div className="mt-8 rounded-xl border border-border bg-white p-5">

            <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">

              <div>
                <label
                  htmlFor="publication-search"
                  className="mb-2 block text-sm font-medium"
                >
                  Search Publications
                </label>

                <div className="relative">

                  <Search
                    size={18}
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
                  />

                  <input
                    id="publication-search"
                    type="search"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    placeholder="Title, author, keyword or DOI..."
                    className="w-full rounded-lg border border-border py-3 pl-10 pr-4 text-sm"
                  />

                </div>
              </div>

              <div>
                <label
                  htmlFor="publication-year"
                  className="mb-2 block text-sm font-medium"
                >
                  Year
                </label>

                <select
                  id="publication-year"
                  value={year}
                  onChange={(event) =>
                    setYear(event.target.value)
                  }
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm"
                >
                  <option value="all">All Years</option>

                  {years.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="publication-type"
                  className="mb-2 block text-sm font-medium"
                >
                  Publication Type
                </label>

                <select
                  id="publication-type"
                  value={type}
                  onChange={(event) =>
                    setType(event.target.value)
                  }
                  className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm"
                >
                  <option value="all">All Types</option>

                  {types.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

              <p
                role="status"
                className="text-sm text-secondary"
              >
                Showing {filteredPublications.length} of{' '}
                {publications.length} publications
              </p>

              {(search || year !== 'all' || type !== 'all') && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-accent hover:underline"
                >
                  Clear Filters
                </button>
              )}

            </div>

          </div>

          {/* Publication cards */}

          <div className="mt-8 space-y-6">

            {filteredPublications.map((publication) => (
              <PublicationCard
                key={publication.id}
                publication={publication}
              />
            ))}

            {filteredPublications.length === 0 && (
              <div className="rounded-xl border border-dashed border-border bg-white px-6 py-16 text-center">

                <Search
                  size={36}
                  aria-hidden="true"
                  className="mx-auto text-secondary"
                />

                <h3 className="mt-4 text-xl font-semibold">
                  No publications found
                </h3>

                <p className="mt-2 text-sm text-secondary">
                  Try a different search term or clear the filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
                >
                  Clear Filters
                </button>

              </div>
            )}

          </div>

        </Container>
      </section>
    </>
  )
}
