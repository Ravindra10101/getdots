import { forwardRef } from 'react'
import './SearchInput.css'

const SearchInput = forwardRef(({ value, onChange, placeholder = "Search..." }, ref) => {
  const handleClear = () => {
    onChange('')
    if (ref?.current) {
      ref.current.focus()
    }
  }

  return (
    <div className="search-input">
      <div className="search-input-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
      </div>
      
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input-field"
        autoComplete="off"
        spellCheck="false"
        aria-label="Search input"
        id="search-modal-title"
      />
      
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="search-input-clear"
          aria-label="Clear search"
        >
          Clear
        </button>
      )}
    </div>
  )
})

SearchInput.displayName = 'SearchInput'

export default SearchInput
