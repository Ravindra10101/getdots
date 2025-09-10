import './FilterTabs.css'

const FilterTabs = ({ activeTab, onTabChange, query, filters }) => {
  // Calculate counts based on filters and mock data
  const getCounts = () => {
    // This would normally come from your data source
    const mockData = {
      all: 30,
      files: 18,
      people: 12
    }
    
    return mockData
  }

  const counts = getCounts()

  const tabs = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'files', label: 'Files', count: counts.files, icon: '📎' },
    { id: 'people', label: 'People', count: counts.people, icon: '👤' }
  ]

  return (
    <div className="filter-tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`filter-tab ${activeTab === tab.id ? 'filter-tab--active' : ''}`}
          onClick={() => onTabChange(tab.id)}
          aria-pressed={activeTab === tab.id}
        >
          {tab.icon && (
            <span className="filter-tab-icon" aria-hidden="true">
              {tab.icon}
            </span>
          )}
          <span className="filter-tab-label">{tab.label}</span>
          <span className="filter-tab-count">{tab.count}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
