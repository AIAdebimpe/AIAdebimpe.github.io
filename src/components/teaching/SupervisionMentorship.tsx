
import {
  GraduationCap,
  Code2,
  Users,
  Network,
} from 'lucide-react'

import { mentorshipAreas } from '../../data/teaching'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const icons = {
  'research-supervision': GraduationCap,
  'computational-mentoring': Code2,
  'academic-support': Users,
  'collaborative-projects': Network,
}

export default function SupervisionMentorship() {
  return (
    <section className="border-y border-border bg-white py-16">
      <Container>

        <SectionHeading
          title="Supervision & Mentorship"
          subtitle="Supporting academic development, research capabilities and independent engineering problem-solving."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {mentorshipAreas.map((area) => {
            const Icon =
              icons[area.id as keyof typeof icons] ?? GraduationCap

            return (
              <article
                key={area.id}
                className="flex items-start gap-4 rounded-xl border border-border bg-background p-6"
              >

                <div className="shrink-0 rounded-lg bg-blue-50 p-3 text-accent">
                  <Icon size={24} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="text-lg font-bold">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {area.description}
                  </p>
                </div>

              </article>
            )
          })}

        </div>

      </Container>
    </section>
  )
}
