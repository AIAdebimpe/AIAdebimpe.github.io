import Container from '../ui/Container'
import { highlights } from '../../data/profile'

export default function HighlightsSection() {
    return (
        <section className="border-b border-border bg-white">
            <Container className="py-10">

                <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">

                    {highlights.map((highlight) => (
                        <div
                            key={highlight.label}
                            className="text-center"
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