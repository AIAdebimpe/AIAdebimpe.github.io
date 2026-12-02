
import {
  FlaskConical,
  Waves,
  Calculator,
  Layers,
  BookOpen,
} from 'lucide-react'

import { teachingAreas } from '../../data/teaching'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import TechnologyTags from '../ui/TechnologyTags'

const icons = {
  'chemical-engineering': FlaskConical,
  'transport-phenomena': Waves,
  'computational-modelling': Calculator,
  'energy-engineering': Layers,
}

export default function TeachingExpertise() {
  return (
    <section className="bg-white py-16">
      <Container>

        <SectionHeading
          title="Teaching Expertise"
          subtitle="Core subject areas spanning chemical engineering, computational science and subsurface energy systems."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {teachingAreas.map((area) => {
            const Icon =
              icons[area.id as keyof typeof icons] ?? BookOpen

            return (
              <article
                key={area.id}
                className="rounded-xl border border-border bg-background p-6"
              >

                <div className="inline-flex rounded-lg bg-blue-50 p-3 text-accent">
                  <Icon size={26} aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-xl font-bold">
                  {area.title}
                </h3>

                <p className="mt-3 leading-relaxed text-secondary">
                  {area.description}
                </p>

                <div className="mt-5">
                  <TechnologyTags
                    technologies={area.topics}
                  />
                </div>

              </article>
            )
          })}

        </div>

      </Container>
    </section>
  )
}
