'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

interface SearchResult {
  slug: string
  title: string
  excerpt: string
  matches: number
}

interface SearchIndexItem {
  slug: string
  title: string
  content: string
}

export default function Search() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [searchIndex, setSearchIndex] = useState<SearchIndexItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load search index
  useEffect(() => {
    const loadSearchIndex = async () => {
      try {
        const response = await fetch('/search-index.json')
        const data = await response.json()
        setSearchIndex(data)
      } catch (error) {
        console.error('Failed to load search index:', error)
      }
    }
    loadSearchIndex()
  }, [])

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      // Escape to close
      if (e.key === 'Escape') {
        setIsOpen(false)
        setQuery('')
        setResults([])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Perform search
  useEffect(() => {
    if (!query.trim() || searchIndex.length === 0) {
      setResults([])
      return
    }

    setIsLoading(true)
    const searchTerm = query.toLowerCase()
    
    const searchResults = searchIndex
      .map((item) => {
        const titleMatch = item.title.toLowerCase().includes(searchTerm)
        const contentMatch = item.content.toLowerCase().includes(searchTerm)
        
        if (!titleMatch && !contentMatch) return null

        // Count matches
        const matches = (item.content.toLowerCase().match(new RegExp(searchTerm, 'g')) || []).length

        // Create excerpt
        const contentLower = item.content.toLowerCase()
        const index = contentLower.indexOf(searchTerm)
        const start = Math.max(0, index - 60)
        const end = Math.min(item.content.length, index + searchTerm.length + 60)
        let excerpt = item.content.slice(start, end)
        
        if (start > 0) excerpt = '...' + excerpt
        if (end < item.content.length) excerpt = excerpt + '...'

        // Highlight search term in excerpt
        const regex = new RegExp(`(${searchTerm})`, 'gi')
        excerpt = excerpt.replace(regex, '<mark>$1</mark>')

        return {
          slug: item.slug,
          title: item.title,
          excerpt,
          matches,
        }
      })
      .filter((result): result is SearchResult => result !== null)
      .sort((a, b) => b.matches - a.matches)
      .slice(0, 10) // Limit to 10 results

    setResults(searchResults)
    setIsLoading(false)
  }, [query, searchIndex])

  const handleResultClick = () => {
    setIsOpen(false)
    setQuery('')
    setResults([])
  }

  return (
    <>
      {/* Search Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
        title="Search (Cmd/Ctrl + K)"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="hidden md:inline text-sm">Search</span>
        <kbd className="hidden md:inline px-2 py-0.5 text-xs border border-gray-300 dark:border-gray-700 rounded">⌘K</kbd>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="flex min-h-full items-start justify-center p-4 pt-16">
            <div className="relative w-full max-w-2xl bg-white dark:bg-black rounded-lg shadow-2xl border border-gray-200 dark:border-gray-800">
              {/* Search Input */}
              <div className="flex items-center border-b border-gray-200 dark:border-gray-800 px-4">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search documentation..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 px-4 py-4 bg-transparent border-0 focus:outline-none focus:ring-0 text-lg"
                />
                {query && (
                  <button
                    onClick={() => {
                      setQuery('')
                      setResults([])
                    }}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="max-h-96 overflow-y-auto">
                {isLoading && (
                  <div className="p-8 text-center text-gray-500">
                    Searching...
                  </div>
                )}

                {!isLoading && query && results.length === 0 && (
                  <div className="p-8 text-center text-gray-500">
                    No results found for &quot;{query}&quot;
                  </div>
                )}

                {!isLoading && results.length > 0 && (
                  <div className="py-2">
                    {results.map((result) => (
                      <Link
                        key={result.slug}
                        href={`/${result.slug}`}
                        onClick={handleResultClick}
                        className="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors border-b border-gray-100 dark:border-gray-900 last:border-0"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                              {result.title}
                            </h3>
                            <p
                              className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2"
                              dangerouslySetInnerHTML={{ __html: result.excerpt }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 whitespace-nowrap">
                            {result.matches} {result.matches === 1 ? 'match' : 'matches'}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {!query && (
                  <div className="p-8 text-center text-gray-500">
                    <p className="mb-2">Start typing to search...</p>
                    <p className="text-sm">Try searching for &quot;functions&quot;, &quot;traits&quot;, or &quot;testing&quot;</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className="px-2 py-0.5 border border-gray-300 dark:border-gray-700 rounded">↑↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-2 py-0.5 border border-gray-300 dark:border-gray-700 rounded">Enter</kbd>
                    Select
                  </span>
                </div>
                <span className="flex items-center gap-1">
                  <kbd className="px-2 py-0.5 border border-gray-300 dark:border-gray-700 rounded">Esc</kbd>
                  Close
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
