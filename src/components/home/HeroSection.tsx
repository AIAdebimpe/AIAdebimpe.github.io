import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

import Container from '../ui/Container'
import { profile } from '../../data/profile'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <Container className="relative py-20 md:py-28 lg:py-32">

        <div className="max-w-4xl">

          <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-accent">
            Research · Engineering · Technology
          </p>

          <p className="mb-4 text-xl font-medium text-secondary">
            {profile.name}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
            {profile.title}
          </h1>

          <h2 className="mt-6 text-xl font-medium text-accent md:text-2xl">
            {profile.tagline}
          </h2>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-secondary md:text-lg">
            {profile.summary}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/research"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Explore Research
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 font-semibold text-primary transition-colors hover:bg-slate-100"
            >
              View Projects
            </Link>

            <Link
              to="/cv"
              className="inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold text-secondary transition-colors hover:text-accent"
            >
              <FileText size={18} />
              View CV
            </Link>

          </div>

          <div className="mt-10 flex items-center gap-4">

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg border border-border p-3 text-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <FaGithub size={22} />
            </a>

          </div>

        </div>
      </Container>
    </section>
  )
}