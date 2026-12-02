
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiOrcid } from 'react-icons/si'

import Container from '../ui/Container'
import { profile } from '../../data/profile'

export default function HeroSection() {
  const socialLinks = [
    {
      name: 'GitHub',
      url: profile.github,
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      url: profile.linkedin,
      icon: FaLinkedin,
    },
    {
      name: 'ORCID',
      url: profile.orcid,
      icon: SiOrcid,
    },
  ]

  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <Container>
        <div
          className={`grid items-center gap-10 py-16 md:py-20 lg:gap-16 lg:py-24 ${profile.image ? 'lg:grid-cols-[3fr_2fr]' : ''
            }`}
        >
          {/* Professional introduction */}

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

            {/* Primary actions */}

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Explore Research
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3 font-semibold text-primary transition-colors hover:bg-slate-100"
              >
                View Projects
              </Link>
            </div>

            {/* Professional profiles */}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {socialLinks
                .filter((social) => Boolean(social.url))
                .map((social) => {
                  const Icon = social.icon

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} profile`}
                      title={social.name}
                      className="rounded-lg border border-border p-3 text-secondary transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon size={22} aria-hidden="true" />
                    </a>
                  )
                })}
            </div>
          </div>

          {/* Profile picture */}

          {profile.image && (
            <div className="flex justify-center lg:justify-end">
              <img
                src={profile.image}
                alt={profile.imageAlt ?? 'Profile portrait'}
                width={800}
                height={800}
                loading="eager"
                fetchPriority="high"
                className="aspect-square w-full max-w-[280px] rounded-2xl border border-border object-cover object-center shadow-lg sm:max-w-[320px] lg:max-w-[380px]"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
