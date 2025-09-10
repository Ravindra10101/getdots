import { useState, useEffect, useRef } from 'react'
import SearchInput from './SearchInput'
import FilterTabs from './FilterTabs'
import FilterDropdown from './FilterDropdown'
import SearchResults from './SearchResults'
import './SearchModal.css'

const SearchModal = ({ onClose }) => {
  const [query, setQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [filters, setFilters] = useState({
    files: true,
    people: true,
    chats: false,
    lists: false
  })
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const modalRef = useRef(null)
  const inputRef = useRef(null)

  // Focus input when modal opens
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  // Handle escape key and focus trap
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        
        if (focusableElements && focusableElements.length > 0) {
          const firstElement = focusableElements[0]
          const lastElement = focusableElements[focusableElements.length - 1]
          
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus()
              e.preventDefault()
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus()
              e.preventDefault()
            }
          }
        }
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.addEventListener('keydown', handleTabKey)
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('keydown', handleTabKey)
    }
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const handleQueryChange = (newQuery) => {
    setQuery(newQuery)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
  }

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
  }

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) {
      onClose()
    }
  }

  return (
    <div 
      className="search-modal-backdrop"
      ref={modalRef}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <div className="search-modal">
        <div className="search-modal-header">
          <SearchInput
            ref={inputRef}
            value={query}
            onChange={handleQueryChange}
            placeholder="Search..."
          />
        </div>

        <div className="search-modal-content">
          <div className="search-modal-tabs">
            <FilterTabs
              activeTab={activeTab}
              onTabChange={handleTabChange}
              query={query}
              filters={filters}
            />
            <FilterDropdown
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>

          <div className="search-modal-results">
            <SearchResults
              query={query}
              activeTab={activeTab}
              filters={filters}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchModal
