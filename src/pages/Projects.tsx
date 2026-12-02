
import { useState } from 'react'
import { Search, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

import { projects } from '../data/projects'
import { profile } from '../data/profile'

import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'

import ProjectCard from '../components/projects/ProjectCard'
import ProjectFilters from '../components/projects/ProjectFilters'

const categories = [
  ...new Set(projects.map((project) => project.category)),
].sort()

export default function Projects() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  const searchTerm = search.trim().toLowerCase()

  const filteredProjects = projects
    .filter((project) => {
      const searchableContent = [
        project.title,
        project.description,
        project.category,
        project.role,
        project.objective,
        ...project.technologies,
        ...(project.contributions ?? []),
        ...(project.outcomes ?? []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      const matchesSearch =
        searchableContent.includes(searchTerm)

      const matchesCategory =
        category === 'all' ||
        project.category === category

      return matchesSearch && matchesCategory
    })
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured),
    )

  function clearFilters() {
    setSearch('')
    setCategory('all')
  }

  return (
    <>
      <PageHeader
        label="Software Engineering Portfolio"
        title="Projects"
        description="Selected projects demonstrating scientific computing, numerical modelling, full-stack software development and intelligent engineering solutions."
      />

      <section className="border-b border-border bg-white py-8">
        <Container>

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div>
              <h2 className="text-lg font-semibold">
                From Scientific Research to Software Solutions
              </h2>

              <p className="mt-2 text-sm text-secondary">
                Explore research software, enterprise applications
                and ongoing technical projects.
              </p>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              <FaGithub size={18} />
              View GitHub
              <ExternalLink size={14} />
            </a>

          </div>

        </Container>
      </section>

      <section className="py-16">
        <Container>

          <SectionHeading
            title="Selected Projects"
            subtitle="Explore technical implementations, engineering contributions and project outcomes."
          />

          <div className="mt-8">
            <ProjectFilters
              search={search}
              category={category}
              categories={categories}
              resultCount={filteredProjects.length}
              totalCount={projects.length}
              onSearchChange={setSearch}
              onCategoryChange={setCategory}
              onClear={clearFilters}
            />
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">

            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </div>

          {filteredProjects.length === 0 && (
            <div className="mt-8 rounded-xl border border-dashed border-border bg-white px-6 py-16 text-center">

              <Search
                size={36}
                className="mx-auto text-secondary"
                aria-hidden="true"
              />

              <h3 className="mt-4 text-xl font-semibold">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-secondary">
                Try another technology, keyword or category.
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

        </Container>
      </section>
    </>
  )
}
