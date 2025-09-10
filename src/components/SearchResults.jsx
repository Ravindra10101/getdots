import { useMemo } from 'react'
import ResultItem from './ResultItem'
import './SearchResults.css'

const SearchResults = ({ query, activeTab, filters }) => {
  // Mock data that matches the design
  const mockData = {
    people: [
      {
        id: 1,
        type: 'person',
        name: 'Caroline Dribsson',
        status: 'Unactivated',
        statusType: 'inactive',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        lastActive: null
      },
      {
        id: 2,
        type: 'person',
        name: 'Adam Cadribean',
        status: 'Active 1w ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        lastActive: '1w ago'
      },
      {
        id: 3,
        type: 'person',
        name: 'Margareth Cendribgssen',
        status: 'Active 1w ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
        lastActive: '1w ago'
      },
      {
        id: 7,
        type: 'person',
        name: 'Randall Johnsson',
        status: 'Active now',
        statusType: 'online',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
        lastActive: 'now'
      },
      {
        id: 8,
        type: 'person',
        name: 'Kristinge Karand',
        status: 'Active 2d ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
        lastActive: '2d ago'
      },
      {
        id: 12,
        type: 'person',
        name: 'Sarah Johnson',
        status: 'Active now',
        statusType: 'online',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
        lastActive: 'now'
      },
      {
        id: 13,
        type: 'person',
        name: 'Michael Chen',
        status: 'Active 3h ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
        lastActive: '3h ago'
      },
      {
        id: 14,
        type: 'person',
        name: 'Emily Rodriguez',
        status: 'Active 1d ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face',
        lastActive: '1d ago'
      },
      {
        id: 15,
        type: 'person',
        name: 'David Kim',
        status: 'Offline',
        statusType: 'offline',
        avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=40&h=40&fit=crop&crop=face',
        lastActive: '2d ago'
      },
      {
        id: 16,
        type: 'person',
        name: 'Lisa Anderson',
        status: 'Active 5m ago',
        statusType: 'online',
        avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=40&h=40&fit=crop&crop=face',
        lastActive: '5m ago'
      },
      {
        id: 17,
        type: 'person',
        name: 'James Wilson',
        status: 'Active 30m ago',
        statusType: 'away',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face',
        lastActive: '30m ago'
      },
      {
        id: 18,
        type: 'person',
        name: 'Maria Garcia',
        status: 'Unactivated',
        statusType: 'inactive',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        lastActive: null
      }
    ],
    files: [
      {
        id: 4,
        type: 'file',
        name: 'final_dribbble_presentation.jpg',
        context: 'in Presentations • Edited 1w ago',
        fileType: 'image',
        icon: '📄'
      },
      {
        id: 5,
        type: 'file',
        name: 'dribbble_animation.avi',
        context: 'in Videos • Added 1y ago',
        fileType: 'video',
        icon: '▶️'
      },
      {
        id: 6,
        type: 'folder',
        name: 'Dribbble Folder',
        context: 'in Projects • Edited 2m ago',
        fileType: 'folder',
        icon: '📁',
        fileCount: '12 Files'
      },
      {
        id: 9,
        type: 'folder',
        name: 'Random Michal Folder',
        context: 'in Photos • Edited 12m ago',
        fileType: 'folder',
        icon: '📁',
        fileCount: '12 Files'
      },
      {
        id: 10,
        type: 'file',
        name: 'crative_file_frandkies.jpg',
        context: 'in Photos/Assets • Edited 12m ago',
        fileType: 'image',
        icon: '📄'
      },
      {
        id: 11,
        type: 'file',
        name: 'files_krande_michelle.avi',
        context: 'in Videos • Added 12m ago',
        fileType: 'video',
        icon: '▶️'
      },
      {
        id: 19,
        type: 'file',
        name: 'project_proposal.pdf',
        context: 'in Documents • Edited 2d ago',
        fileType: 'document',
        icon: '📄'
      },
      {
        id: 20,
        type: 'file',
        name: 'team_meeting_notes.docx',
        context: 'in Documents • Edited 1d ago',
        fileType: 'document',
        icon: '📄'
      },
      {
        id: 21,
        type: 'folder',
        name: 'Design Assets',
        context: 'in Projects • Edited 3d ago',
        fileType: 'folder',
        icon: '📁',
        fileCount: '24 Files'
      },
      {
        id: 22,
        type: 'file',
        name: 'logo_variations.ai',
        context: 'in Design Assets • Edited 1w ago',
        fileType: 'design',
        icon: '🎨'
      },
      {
        id: 23,
        type: 'file',
        name: 'user_research_data.xlsx',
        context: 'in Research • Edited 4d ago',
        fileType: 'spreadsheet',
        icon: '📊'
      },
      {
        id: 24,
        type: 'folder',
        name: 'Marketing Materials',
        context: 'in Projects • Edited 1w ago',
        fileType: 'folder',
        icon: '📁',
        fileCount: '8 Files'
      },
      {
        id: 25,
        type: 'file',
        name: 'brand_guidelines.pdf',
        context: 'in Marketing Materials • Edited 2w ago',
        fileType: 'document',
        icon: '📄'
      },
      {
        id: 26,
        type: 'file',
        name: 'product_demo.mp4',
        context: 'in Videos • Added 3d ago',
        fileType: 'video',
        icon: '▶️'
      },
      {
        id: 27,
        type: 'file',
        name: 'screenshot_2024.png',
        context: 'in Screenshots • Added 1d ago',
        fileType: 'image',
        icon: '📸'
      },
      {
        id: 28,
        type: 'folder',
        name: 'Code Repository',
        context: 'in Development • Edited 2h ago',
        fileType: 'folder',
        icon: '📁',
        fileCount: '156 Files'
      },
      {
        id: 29,
        type: 'file',
        name: 'package.json',
        context: 'in Code Repository • Edited 1h ago',
        fileType: 'code',
        icon: '💻'
      },
      {
        id: 30,
        type: 'file',
        name: 'README.md',
        context: 'in Code Repository • Edited 2h ago',
        fileType: 'document',
        icon: '📄'
      }
    ]
  }

  const filteredResults = useMemo(() => {
    if (!query.trim()) {
      return []
    }

    let results = []

    // Add people if filter is enabled
    if (filters.people) {
      results = results.concat(mockData.people)
    }

    // Add files if filter is enabled
    if (filters.files) {
      results = results.concat(mockData.files)
    }

    // Filter by active tab
    if (activeTab === 'people') {
      results = results.filter(item => item.type === 'person')
    } else if (activeTab === 'files') {
      results = results.filter(item => item.type === 'file' || item.type === 'folder')
    }

    // Filter by query (case insensitive)
    const queryLower = query.toLowerCase()
    results = results.filter(item => 
      item.name.toLowerCase().includes(queryLower)
    )

    return results
  }, [query, activeTab, filters])

  const highlightText = (text, query) => {
    if (!query.trim()) return text
    
    const regex = new RegExp(`(${query})`, 'gi')
    const parts = text.split(regex)
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="search-highlight">{part}</mark>
      ) : part
    )
  }

  if (!query.trim()) {
    return (
      <div className="search-results-empty">
        <div className="search-results-empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <h3 className="search-results-empty-title">Start typing to search</h3>
        <p className="search-results-empty-description">
          Search for people, files, and more across your workspace
        </p>
      </div>
    )
  }

  if (filteredResults.length === 0) {
    return (
      <div className="search-results-empty">
        <div className="search-results-empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <h3 className="search-results-empty-title">No results found</h3>
        <p className="search-results-empty-description">
          Try adjusting your search terms or filters
        </p>
      </div>
    )
  }

  return (
    <div className="search-results">
      {filteredResults.map((item) => (
        <ResultItem
          key={item.id}
          item={item}
          query={query}
          highlightText={highlightText}
        />
      ))}
      
      {/* Loading placeholder for more results */}
      <div className="search-results-loading">
        <div className="search-results-loading-skeleton"></div>
      </div>
    </div>
  )
}

export default SearchResults
