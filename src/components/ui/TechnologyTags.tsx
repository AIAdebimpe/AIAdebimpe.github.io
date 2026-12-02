interface TechnologyTagsProps {
  technologies: string[]
}

export default function TechnologyTags({
  technologies,
}: TechnologyTagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <span
          key={technology}
          className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
        >
          {technology}
        </span>
      ))}
    </div>
  )
}