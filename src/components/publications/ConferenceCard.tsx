import {
  Calendar,
  MapPin,
  Presentation,
} from 'lucide-react'

import type { Conference } from '../../types/portfolio'

interface ConferenceCardProps {
  conference: Conference
}

export default function ConferenceCard({
  conference,
}: ConferenceCardProps) {
  return (
    <article className="rounded-xl border border-border bg-white p-6">

      <div className="flex items-start gap-4">

        <div className="rounded-lg bg-blue-50 p-3 text-accent">
          <Presentation size={24} />
        </div>

        <div className="flex-1">

          <h3 className="text-lg font-bold">
            {conference.name}
          </h3>

          <div className="mt-3 flex flex-wrap gap-4 text-sm text-secondary">

            <span className="inline-flex items-center gap-2">
              <Calendar size={16} />
              {conference.year}
            </span>

            {conference.location && (
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} />
                {conference.location}
              </span>
            )}

          </div>

          {conference.presentationTitle && (
            <p className="mt-4 leading-relaxed text-secondary">
              {conference.presentationTitle}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2">

            <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-medium text-accent">
              {conference.presentationType}
            </span>

            {conference.status && (
              <span className="rounded-md bg-slate-100 px-3 py-1 text-xs text-secondary">
                {conference.status}
              </span>
            )}

          </div>

        </div>
      </div>
    </article>
  )
}