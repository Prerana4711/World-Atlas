import React from 'react'
import { SORTS } from './sorts'

const SearchFilter = ({ search, onSearch, region, regions, onRegion, sort, onSort }) => {
  return (
    <section className='section-searchFilter' aria-label='Search and filter countries'>
      <input
        type='text'
        placeholder='Search by country or capital...'
        aria-label='Search by country or capital'
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className='filter-controls'>
        <div className='sort-buttons' role='group' aria-label='Sort by name'>
          {SORTS.filter((s) => s.short).map((s) => (
            <button
              key={s.value}
              type='button'
              className={`sort-btn ${sort === s.value ? 'active' : ''}`}
              aria-pressed={sort === s.value}
              onClick={() => onSort(s.value)}
            >
              {s.short}
            </button>
          ))}
        </div>

        <select value={sort} onChange={(e) => onSort(e.target.value)} aria-label='Sort countries'>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <select value={region} onChange={(e) => onRegion(e.target.value)} aria-label='Filter by region'>
          <option value='all'>All Regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default SearchFilter
