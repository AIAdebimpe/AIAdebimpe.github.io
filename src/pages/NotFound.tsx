import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="text-6xl font-bold">404</h1>

      <p className="mt-4 text-slate-600">
        Page not found.
      </p>

      <Link
        to="/"
        className="inline-block mt-6 text-blue-600"
      >
        Return to homepage
      </Link>
    </section>
  )
}