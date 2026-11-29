import { Link } from 'react-router-dom'
import { Code2, ArrowRight } from 'lucide-react'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { projects } from '../../data/projects'

export default function FeaturedProjects() {
  const featuredProjects = projects.filter(
    (project) => project.featured,
  )

  return (
    <section className="bg-background py-20">
      <Container>

        <SectionHeading
          title="Featured Software Projects"
          subtitle="Selected applications spanning scientific computing and software engineering."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <Code2
                size={30}
                className="mb-5 text-accent"
              />

              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                {project.category}
              </p>

              <h3 className="mt-3 text-xl font-bold text-primary">
                {project.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>

            </article>
          ))}

        </div>

        <div className="mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </div>

      </Container>
    </section>
  )
}