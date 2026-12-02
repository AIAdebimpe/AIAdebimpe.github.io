import Container from './Container'

interface PageHeaderProps {
  label?: string
  title: string
  description: string
}

export default function PageHeader({
  label,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="bg-primary py-16 text-white md:py-24">
      <Container>

        {label && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-300">
            {label}
          </p>
        )}

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-5xl">
          {title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">
          {description}
        </p>

      </Container>
    </section>
  )
}