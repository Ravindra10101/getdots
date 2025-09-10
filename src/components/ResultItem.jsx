import './ResultItem.css'

const ResultItem = ({ item, query, highlightText }) => {
  const handleClick = () => {
    // Handle item click - could navigate to item or show details
    console.log('Clicked item:', item)
  }

  const getStatusColor = (statusType) => {
    switch (statusType) {
      case 'online':
        return 'var(--color-status-online)'
      case 'away':
        return 'var(--color-status-away)'
      case 'offline':
        return 'var(--color-status-offline)'
      case 'inactive':
        return 'var(--color-status-inactive)'
      default:
        return 'var(--color-text-muted)'
    }
  }

  if (item.type === 'person') {
    return (
      <div 
        className="result-item result-item--person" 
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
          }
        }}
        aria-label={`View profile for ${item.name}, ${item.status}`}
      >
        <div className="result-item-avatar">
          <img 
            src={item.avatar} 
            alt={`${item.name} profile picture`}
            className="result-item-avatar-image"
          />
          <div 
            className="result-item-status-dot"
            style={{ backgroundColor: getStatusColor(item.statusType) }}
            aria-label={`Status: ${item.status}`}
          />
        </div>
        
        <div className="result-item-content">
          <div className="result-item-name">
            {highlightText(item.name, query)}
          </div>
          <div className="result-item-meta">
            {item.status}
          </div>
        </div>
      </div>
    )
  }

  if (item.type === 'file' || item.type === 'folder') {
    return (
      <div 
        className="result-item result-item--file" 
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
          }
        }}
        aria-label={`Open ${item.name}, ${item.context}`}
      >
        <div className="result-item-icon">
          {item.type === 'folder' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
            </svg>
          ) : item.fileType === 'video' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polygon points="5,3 19,12 5,21"/>
            </svg>
          ) : item.fileType === 'image' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21,15 16,10 5,21"/>
            </svg>
          ) : item.fileType === 'spreadsheet' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10,9 9,9 8,9"/>
            </svg>
          ) : item.fileType === 'design' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          ) : item.fileType === 'code' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="16,18 22,12 16,6"/>
              <polyline points="8,6 2,12 8,18"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
            </svg>
          )}
        </div>
        
        <div className="result-item-content">
          <div className="result-item-name">
            {highlightText(item.name, query)}
          </div>
          <div className="result-item-meta">
            {item.fileCount && (
              <span className="result-item-file-count">{item.fileCount}</span>
            )}
            <span className="result-item-context">{item.context}</span>
          </div>
        </div>
      </div>
    )
  }

  return null
}

export default ResultItem
