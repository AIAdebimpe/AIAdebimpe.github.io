interface SectionHeadingProps {
  title: string
  subtitle?: string
  centred?: boolean
}

export default function SectionHeading({
  title,
  subtitle,
  centred = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centred ? 'text-center' : ''}`}>
      <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">
        {title}
      </h2>

      <div
        className={`mt-4 h-1 w-12 rounded-full bg-accent ${
          centred ? 'mx-auto' : ''
        }`}
      />

      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  )
}