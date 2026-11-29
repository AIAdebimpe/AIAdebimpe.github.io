import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'

import Container from '../ui/Container'

export default function CallToAction() {
  return (
    <section className="bg-primary py-20 text-white">
      <Container className="text-center">

        <h2 className="text-3xl font-bold md:text-4xl">
          Interested in Working Together?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          I welcome opportunities for research collaboration,
          scientific software development and innovative
          engineering projects.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <Mail size={18} />
            Get in Touch
          </Link>

          <Link
            to="/cv"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
          >
            View My CV
            <ArrowRight size={18} />
          </Link>

        </div>

      </Container>
    </section>
  )
}