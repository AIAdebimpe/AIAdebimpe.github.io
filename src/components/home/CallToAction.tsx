import Container from '../ui/Container'
import ContactButton from '../contact/ContactButton'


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
          <ContactButton />
        </div>

      </Container>
    </section>
  )
}