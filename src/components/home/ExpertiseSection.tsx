import {
    FlaskConical,
    Calculator,
    Code2,
    BrainCircuit,
} from 'lucide-react'

import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { expertise } from '../../data/expertise'

const icons = {
    research: FlaskConical,
    modelling: Calculator,
    software: Code2,
    ai: BrainCircuit,
}

export default function ExpertiseSection() {
    return (
        <section className="bg-background py-20">
            <Container>

                <SectionHeading
                    title="Areas of Expertise"
                    subtitle="Combining scientific knowledge, computational methods and modern software engineering."
                    centred
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                    {expertise.map((item) => {
                        const Icon =
                            icons[item.id as keyof typeof icons]

                        return (
                            <article
                                key={item.id}
                                className="rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-lg"
                            >
                                <div className="mb-5 inline-flex rounded-lg bg-blue-50 p-3 text-accent">
                                    <Icon size={28} />
                                </div>

                                <h3 className="text-xl font-bold text-primary">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-sm leading-relaxed text-secondary">
                                    {item.description}
                                </p>

                                <div className="mt-6 flex flex-wrap gap-2">

                                    {item.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                                        >
                                            {skill}
                                        </span>
                                    ))}

                                </div>
                            </article>
                        )
                    })}

                </div>
            </Container>
        </section>
    )
}