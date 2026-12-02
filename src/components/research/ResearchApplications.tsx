import { Leaf, Layers, Droplets, Factory } from 'lucide-react'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const applications = [
  {
    title: 'Carbon Capture and Storage',
    description:
      'Understanding long-term CO₂ trapping and ' +
      'redistribution in geological formations.',
    icon: Leaf,
  },
  {
    title: 'Underground Hydrogen Storage',
    description:
      'Investigating multiphase transport and gas ' +
      'retention in subsurface storage systems.',
    icon: Layers,
  },
  {
    title: 'Environmental Engineering',
    description:
      'Understanding contaminant transport and ' +
      'multiphase processes in porous environments.',
    icon: Droplets,
  },
  {
    title: 'Industrial Transport Processes',
    description:
      'Applying computational transport models to ' +
      'engineering and separation processes.',
    icon: Factory,
  },
]

export default function ResearchApplications() {
  return (
    <section className="bg-background py-20">
      <Container>

        <SectionHeading
          title="Research Applications"
          subtitle="Connecting fundamental scientific research with practical engineering challenges."
          centred
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {applications.map((application) => {
            const Icon = application.icon

            return (
              <article
                key={application.title}
                className="rounded-xl border border-border bg-white p-6"
              >
                <Icon
                  size={32}
                  className="mb-5 text-accent"
                />

                <h3 className="text-lg font-bold">
                  {application.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-secondary">
                  {application.description}
                </p>
              </article>
            )
          })}

        </div>
      </Container>
    </section>
  )
}