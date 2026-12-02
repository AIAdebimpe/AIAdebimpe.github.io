import PageHeader from '../components/ui/PageHeader'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'

import ResearchInterests from '../components/research/ResearchInterests'
import ResearchCard from '../components/research/ResearchCard'
import ResearchMethodology from '../components/research/ResearchMethodology'
import ResearchApplications from '../components/research/ResearchApplications'

import CallToAction from '../components/home/CallToAction'

import { research } from '../data/research'

export default function Research() {
  return (
    <>
      <PageHeader
        label="Scientific Research"
        title="Computational Science & Engineering"
        description="Investigating complex physical processes through pore-scale modelling, numerical simulation and scientific computing."
      />

      <ResearchInterests />

      <section className="bg-background py-20">
        <Container>

          <SectionHeading
            title="Research Projects"
            subtitle="Selected completed and ongoing computational research investigations."
          />

          <div className="space-y-8">
            {research.map((item) => (
              <ResearchCard
                key={item.id}
                research={item}
              />
            ))}
          </div>

        </Container>
      </section>

      <ResearchMethodology />
      <ResearchApplications />
      <CallToAction />
    </>
  )
}