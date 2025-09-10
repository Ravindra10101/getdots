import { useState } from 'react'
import SearchModal from './components/SearchModal'
import './App.css'

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <h1 className="app-title">Search UI Demo</h1>
            <button 
              className="search-trigger"
              onClick={handleSearchToggle}
              aria-label="Open search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <span>Search</span>
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="content">
            <h2>Welcome to the Search UI</h2>
            <p>Click the search button in the header to open the search modal.</p>
            
            <div className="demo-section">
              <h3>Features</h3>
              <ul className="feature-list">
                <li>Real-time search with filtering</li>
                <li>Category tabs (All, Files, People)</li>
                <li>Filter toggles for different content types</li>
                <li>Responsive design</li>
                <li>Accessible keyboard navigation</li>
                <li>Smooth animations and transitions</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {isSearchOpen && (
        <SearchModal onClose={() => setIsSearchOpen(false)} />
      )}
    </div>
  )
}

export default App
