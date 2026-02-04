import { memo } from 'react'

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search-projects" className="sr-only">
        Search Projects
      </label>
      <input
        id="search-projects"
        type="text"
        placeholder="Search Projects"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search Projects"
      />
    </div>
  )
}

export default memo(SearchBar)
