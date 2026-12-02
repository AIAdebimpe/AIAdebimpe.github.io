import { Search } from 'lucide-react'

interface PublicationFiltersProps {
  search: string
  year: string
  type: string
  years: number[]
  onSearchChange: (value: string) => void
  onYearChange: (value: string) => void
  onTypeChange: (value: string) => void
}

export default function PublicationFilters({
  search,
  year,
  type,
  years,
  onSearchChange,
  onYearChange,
  onTypeChange,
}: PublicationFiltersProps) {
  return (
    <div className="grid gap-4 rounded-xl border border-border bg-white p-5 md:grid-cols-3">

      <div>
        <label
          htmlFor="publication-search"
          className="mb-2 block text-sm font-semibold"
        >
          Search Publications
        </label>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            id="publication-search"
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Title, author or keyword"
            className="w-full rounded-lg border border-border py-2.5 pl-10 pr-4 text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="publication-year"
          className="mb-2 block text-sm font-semibold"
        >
          Publication Year
        </label>

        <select
          id="publication-year"
          value={year}
          onChange={(event) =>
            onYearChange(event.target.value)
          }
          className="w-full rounded-lg border border-border px-4 py-2.5 text-sm"
        >
          <option value="all">All Years</option>

          {years.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="publication-type"
          className="mb-2 block text-sm font-semibold"
        >
          Publication Type
        </label>

        <select
          id="publication-type"
          value={type}
          onChange={(event) =>
            onTypeChange(event.target.value)
          }
          className="w-full rounded-lg border border-border px-4 py-2.5 text-sm"
        >
          <option value="all">All Types</option>
          <option value="Journal Article">
            Journal Article
          </option>
          <option value="Conference Paper">
            Conference Paper
          </option>
          <option value="Preprint">
            Preprint
          </option>
        </select>
      </div>

    </div>
  )
}