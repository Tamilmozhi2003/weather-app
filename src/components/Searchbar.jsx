import React, { useState, useEffect, useRef } from 'react';
import $ from 'jquery';

export default function Searchbar({
  onSearch,
  onGeoSearch,
  recentSearches = [],
  onClearHistory,
  searchRef
}) {
  const [query, setQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const containerRef = useRef(null);

  // Close recent searches dropdown if clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowHistory(false);
      
      // Visual jQuery click/search indicator animation on the button
      $('.search-submit-btn').addClass('btn-clicked');
      setTimeout(() => $('.search-submit-btn').removeClass('btn-clicked'), 200);
    }
  };

  const handleRecentClick = (city) => {
    setQuery(city);
    onSearch(city);
    setShowHistory(false);
  };

  const handleGeoClick = () => {
    onGeoSearch();
    // jQuery visual scale animation on geolocation button
    $('.geo-btn').addClass('btn-clicked');
    setTimeout(() => $('.geo-btn').removeClass('btn-clicked'), 200);
  };

  const handleClear = () => {
    $('.search-input').val(''); // jQuery Setter
    setQuery('');
    $('.search-input').trigger('focus');
  };

  return (
    <div ref={containerRef} className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        {/* Geolocation Button */}
        <button
          type="button"
          onClick={handleGeoClick}
          className="geo-btn nav-btn"
          title="Use Current Location (Keyboard: L)"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="geo-icon">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        </button>

        {/* Input Bar wrapper */}
        <div className="search-input-wrapper">
          <input
            ref={searchRef}
            type="text"
            className="search-input"
            placeholder="Search city, e.g., Paris, Tokyo..."
            value={query}
            onChange={() => setQuery($('.search-input').val())} // jQuery Getter
            onFocus={() => setShowHistory(true)}
            aria-label="City search input"
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClear}
            >
              &times;
            </button>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="search-submit-btn"
          disabled={!query.trim()}
          aria-label="Search button"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {/* Recent Search History Dropdown */}
      {showHistory && recentSearches.length > 0 && (
        <div className="search-history-dropdown glassmorphism">
          <div className="history-header">
            <span>Recent Searches</span>
            <button type="button" className="history-clear-link" onClick={onClearHistory}>
              Clear All
            </button>
          </div>
          <ul className="history-list">
            {recentSearches.map((city, index) => (
              <li key={index} className="history-item">
                <button
                  type="button"
                  onClick={() => handleRecentClick(city)}
                  className="history-item-btn"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="history-clock-icon">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{city}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
