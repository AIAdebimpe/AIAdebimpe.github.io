import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const methodology = [
  {
    title: 'Problem Formulation',
    description:
      'Identify the governing physical mechanisms, ' +
      'research questions and engineering constraints.',
  },
  {
    title: 'Digital Characterisation',
    description:
      'Represent porous structures using image-derived ' +
      'pore networks and geometric properties.',
  },
  {
    title: 'Physics-Based Modelling',
    description:
      'Formulate mathematical models incorporating ' +
      'capillary forces, fluid flow and mass transfer.',
  },
  {
    title: 'Numerical Implementation',
    description:
      'Develop computational algorithms and scientific ' +
      'software to solve the governing equations.',
  },
  {
    title: 'Verification and Validation',
    description:
      'Assess numerical consistency and compare model ' +
      'predictions with available reference data.',
  },
  {
    title: 'Engineering Interpretation',
    description:
      'Translate simulation outcomes into physical ' +
      'insights and practical engineering implications.',
  },
]

export default function ResearchMethodology() {
  return (
    <section className="bg-white py-20">
      <Container>

        <SectionHeading
          title="Research Methodology"
          subtitle="A systematic approach to computational scientific investigation."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {methodology.map((step, index) => (
            <article
              key={step.title}
              className="rounded-xl border border-border p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-lg font-bold text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>

              <h3 className="mt-5 text-xl font-bold">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {step.description}
              </p>
            </article>
          ))}

        </div>
      </Container>
    </section>
  )
}