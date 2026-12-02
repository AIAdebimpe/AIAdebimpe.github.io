
import { useRef } from 'react'
import { Mail, X, ExternalLink, BookOpen } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../../data/profile'

export default function ContactButton() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const contactLinks = [
    {
      name: 'LinkedIn',
      description: 'Professional networking',
      url: profile.linkedin,
      icon: FaLinkedin,
    },
    {
      name: 'GitHub',
      description: 'Software projects and technical collaboration',
      url: profile.github,
      icon: FaGithub,
    },
    {
      name: 'ORCID',
      description: 'Research profile and publications',
      url: profile.orcid,
      icon: BookOpen,
    },
  ]

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        <Mail size={18} aria-hidden="true" />
        Get in Touch
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-dialog-title"
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-white p-6 text-primary shadow-xl backdrop:bg-black/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close()
          }
        }}
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="contact-dialog-title"
            className="text-2xl font-bold"
          >
            Get in Touch
          </h2>

          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg p-2 text-secondary hover:bg-background"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-secondary">
          Connect with me through my professional profiles
          to explore research, software engineering and
          academic collaboration opportunities.
        </p>

        <div className="mt-6 space-y-3">
          {contactLinks
            .filter((link) => Boolean(link.url))
            .map((link) => {
              const Icon = link.icon

              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-border p-4 transition-colors hover:border-accent hover:bg-blue-50"
                >
                  <Icon
                    size={24}
                    className="shrink-0 text-accent"
                    aria-hidden="true"
                  />

                  <div className="flex-1">
                    <p className="font-semibold">
                      {link.name}
                    </p>

                    <p className="mt-1 text-xs text-secondary">
                      {link.description}
                    </p>
                  </div>

                  <ExternalLink
                    size={16}
                    className="text-secondary"
                    aria-hidden="true"
                  />
                </a>
              )
            })}
        </div>
      </dialog>
    </>
  )
}
