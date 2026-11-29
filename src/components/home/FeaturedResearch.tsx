import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, FlaskConical } from 'lucide-react'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { research } from '../../data/research'

export default function FeaturedResearch() {
  const featuredResearch = research.filter(
    (item) => item.featured,
  )

  return (
    <section className="bg-white py-20">
      <Container>

        <SectionHeading
          title="Featured Research"
          subtitle="Selected contributions to computational science and engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">

          {featuredResearch.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-border p-8 transition-shadow hover:shadow-lg"
            >
              <FlaskConical
                size={32}
                className="mb-5 text-accent"
              />

              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                {item.category}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-primary">
                {item.title}
              </h3>

              <p className="mt-4 flex-1 leading-relaxed text-secondary">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {item.publicationUrl && (
                <a
                  href={item.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
                >
                  Read Publication
                  <ExternalLink size={16} />
                </a>
              )}

            </article>
          ))}

        </div>

        <div className="mt-10">
          <Link
            to="/research"
            className="inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            Explore All Research
            <ArrowRight size={18} />
          </Link>
        </div>

      </Container>
    </section>
  )
}