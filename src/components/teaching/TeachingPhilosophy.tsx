
import {
  FlaskConical,
  Lightbulb,
  Users,
  Laptop,
  MessageSquare,
  BookOpen,
} from 'lucide-react'

import { teachingPrinciples } from '../../data/teaching'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const icons = {
  'research-informed': FlaskConical,
  'problem-based': Lightbulb,
  'inclusive-learning': Users,
  'computational-learning': Laptop,
  feedback: MessageSquare,
  'independent-learning': BookOpen,
}

export default function TeachingPhilosophy() {
  return (
    <section className="py-16">
      <Container>

        <SectionHeading
          title="Teaching Philosophy"
          subtitle="An inclusive, research-informed and practical approach to engineering education."
        />

        <div className="mt-8 rounded-xl border-l-4 border-accent bg-white p-6 md:p-8">

          <p className="text-lg leading-relaxed text-secondary">
            My teaching approach is founded on connecting
            fundamental scientific principles with practical
            engineering challenges. I aim to develop students'
            conceptual understanding, computational capabilities,
            critical thinking and confidence in solving complex
            problems independently.
          </p>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {teachingPrinciples.map((principle) => {
            const Icon =
              icons[principle.id as keyof typeof icons] ?? BookOpen

            return (
              <article
                key={principle.id}
                className="rounded-xl border border-border bg-white p-6"
              >

                <Icon
                  size={28}
                  className="text-accent"
                  aria-hidden="true"
                />

                <h3 className="mt-4 text-lg font-bold">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {principle.description}
                </p>

              </article>
            )
          })}

        </div>

      </Container>
    </section>
  )
}
