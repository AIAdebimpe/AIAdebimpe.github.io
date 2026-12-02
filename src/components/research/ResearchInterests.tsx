import {
  Waves,
  Network,
  ArrowLeftRight,
  Layers,
  Calculator,
  BrainCircuit,
  FlaskConical,
} from 'lucide-react'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { researchInterests } from '../../data/research'

const icons = {
  'multiphase-flow': Waves,
  'pore-scale': Network,
  'mass-transfer': ArrowLeftRight,
  'gas-storage': Layers,
  'scientific-computing': Calculator,
  'machine-learning': BrainCircuit,
}

export default function ResearchInterests() {
  return (
    <section className="bg-white py-20">
      <Container>

        <SectionHeading
          title="Research Interests"
          subtitle="Investigating fundamental transport processes and developing computational solutions for scientific and engineering problems."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {researchInterests.map((interest) => {
            const Icon =
              icons[interest.id as keyof typeof icons] ??
              FlaskConical

            return (
              <article
                key={interest.id}
                className="rounded-xl border border-border p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-5 inline-flex rounded-lg bg-blue-50 p-3 text-accent">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold">
                  {interest.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-secondary">
                  {interest.description}
                </p>
              </article>
            )
          })}

        </div>
      </Container>
    </section>
  )
}