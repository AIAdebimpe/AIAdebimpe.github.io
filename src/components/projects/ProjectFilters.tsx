
import { Search } from 'lucide-react'

interface ProjectFiltersProps {
  search: string
  category: string
  categories: string[]
  resultCount: number
  totalCount: number

  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onClear: () => void
}

export default function ProjectFilters({
  search,
  category,
  categories,
  resultCount,
  totalCount,
  onSearchChange,
  onCategoryChange,
  onClear,
}: ProjectFiltersProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-5">

      <div className="grid gap-4 md:grid-cols-[2fr_1fr]">

        <div>
          <label
            htmlFor="project-search"
            className="mb-2 block text-sm font-medium"
          >
            Search Projects
          </label>

          <div className="relative">

            <Search
              size={18}
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary"
            />

            <input
              id="project-search"
              type="search"
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Project, technology or keyword..."
              className="w-full rounded-lg border border-border py-3 pl-10 pr-4 text-sm"
            />

          </div>
        </div>

        <div>
          <label
            htmlFor="project-category"
            className="mb-2 block text-sm font-medium"
          >
            Project Category
          </label>

          <select
            id="project-category"
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value)
            }
            className="w-full rounded-lg border border-border bg-white px-4 py-3 text-sm"
          >
            <option value="all">
              All Categories
            </option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>
        </div>

      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

        <p
          role="status"
          className="text-sm text-secondary"
        >
          Showing {resultCount} of {totalCount} projects
        </p>

        {(search || category !== 'all') && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-semibold text-accent hover:underline"
          >
            Clear Filters
          </button>
        )}

      </div>

    </div>
  )
}
