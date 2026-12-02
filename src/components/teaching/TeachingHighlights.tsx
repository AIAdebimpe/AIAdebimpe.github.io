
import { teachingHighlights } from '../../data/teaching'
import Container from '../ui/Container'

export default function TeachingHighlights() {
  return (
    <section className="border-b border-border bg-white py-10">
      <Container>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {teachingHighlights.map((highlight) => (
            <div
              key={highlight.label}
              className="rounded-xl border border-border bg-background p-5 text-center"
            >
              <p className="text-2xl font-bold text-accent md:text-3xl">
                {highlight.value}
              </p>

              <p className="mt-2 text-sm font-medium text-secondary">
                {highlight.label}
              </p>
            </div>
          ))}

        </div>
      </Container>
    </section>
  )
}
