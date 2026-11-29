import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

import Container from './ui/Container'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">

          {/* Professional identity */}
          <div>
            <h3 className="text-lg font-bold text-primary">
              Research & Engineering
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-secondary">
              Advancing scientific discovery through
              computational modelling, scientific computing
              and software engineering.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-primary">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3 text-sm text-secondary">
              <Link to="/research" className="hover:text-accent">
                Research
              </Link>

              <Link to="/publications" className="hover:text-accent">
                Publications
              </Link>

              <Link to="/projects" className="hover:text-accent">
                Software Projects
              </Link>

              <Link to="/cv" className="hover:text-accent">
                Curriculum Vitae
              </Link>
            </div>
          </div>

          {/* Professional links */}
          <div>
            <h3 className="font-semibold text-primary">
              Explore My Work
            </h3>

            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://github.com/AIAdebimpe"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-border p-3 text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <FaGithub size={20} />
              </a>

              <Link
                to="/publications"
                aria-label="Research publications"
                className="rounded-lg border border-border p-3 text-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <BookOpen size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center">
          <p className="text-sm text-secondary">
            © {new Date().getFullYear()} | All rights reserved.
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Built with React, TypeScript and Tailwind CSS.
          </p>
        </div>
      </Container>
    </footer>
  )
}