
import {
    GraduationCap,
    MapPin,
    CalendarDays,
    ExternalLink,
    BookOpen,
} from 'lucide-react'

import type { TeachingExperience } from '../../types/portfolio'
import TechnologyTags from '../ui/TechnologyTags'

interface TeachingExperienceCardProps {
    experience: TeachingExperience
}

export default function TeachingExperienceCard({
    experience,
}: TeachingExperienceCardProps) {
    return (
        <article className="rounded-xl border border-border bg-white p-6 md:p-8">

            <div className="flex items-start gap-4">

                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-accent">
                    <GraduationCap size={28} aria-hidden="true" />
                </div>

                <div className="flex-1">

                    <h3 className="text-xl font-bold md:text-2xl">
                        {experience.institution}
                    </h3>

                    <p className="mt-2 font-semibold text-accent">
                        {experience.role}
                    </p>

                    {experience.department && (
                        <p className="mt-1 text-sm text-secondary">
                            Department of {experience.department}
                        </p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-4 text-sm text-secondary">

                        {experience.location && (
                            <span className="inline-flex items-center gap-2">
                                <MapPin size={16} aria-hidden="true" />
                                {experience.location}
                            </span>
                        )}

                        {experience.period && (
                            <span className="inline-flex items-center gap-2">
                                <CalendarDays size={16} aria-hidden="true" />
                                {experience.period}
                            </span>
                        )}

                    </div>

                </div>

            </div>

            <p className="mt-6 leading-relaxed text-secondary">
                {experience.description}
            </p>

            {/* Teaching modules */}

            <div className="mt-8 border-t border-border pt-6">

                <h4 className="flex items-center gap-2 font-semibold">
                    <BookOpen
                        size={20}
                        className="text-accent"
                        aria-hidden="true"
                    />
                    Selected Modules
                </h4>

                <div className="mt-4 grid gap-3 md:grid-cols-2">

                    {experience.modules.map((module) => (
                        <div
                            key={module.title}
                            className="rounded-lg border border-border bg-background p-4"
                        >
                            <p className="text-sm font-semibold">
                                {module.title}
                            </p>

                            <p className="mt-1 text-xs font-medium text-accent">
                                {module.level === 'Both'
                                    ? 'Undergraduate & Postgraduate'
                                    : module.level}
                            </p>

                            {module.description && (
                                <p className="mt-2 text-sm leading-relaxed text-secondary">
                                    {module.description}
                                </p>
                            )}

                        </div>
                    ))}

                </div>

            </div>

            {/* Responsibilities */}

            <div className="mt-8">

                <h4 className="font-semibold">
                    Key Teaching Responsibilities
                </h4>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">

                    {experience.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                    ))}

                </ul>

            </div>

            {/* Achievements */}

            {Boolean(experience.achievements?.length) && (
                <div className="mt-8">

                    <h4 className="font-semibold">
                        Teaching Achievements
                    </h4>

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">

                        {experience.achievements?.map((item) => (
                            <li key={item}>{item}</li>
                        ))}

                    </ul>

                </div>
            )}

            {/* Teaching methodologies */}

            {Boolean(experience.methodologies?.length) && (
                <div className="mt-8">

                    <h4 className="mb-4 font-semibold">
                        Teaching Methodologies
                    </h4>

                    <TechnologyTags
                        technologies={experience.methodologies ?? []}
                    />

                </div>
            )}

            {experience.institutionUrl && (
                <div className="mt-8 border-t border-border pt-5">

                    <a
                        href={experience.institutionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
                    >
                        Visit Institution
                        <ExternalLink size={16} aria-hidden="true" />
                    </a>

                </div>
            )}

        </article>
    )
}
