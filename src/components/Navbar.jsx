import React, { useState } from 'react';

export default function Navbar({
  unit,
  toggleUnit,
  theme,
  toggleTheme,
  favorites = [],
  onSelectFavorite,
  isOffline
}) {
  const [showFavDropdown, setShowFavDropdown] = useState(false);

  return (
    <header className="navbar-container">
      <div className="navbar-left">
        <div className="logo-group">
          <svg className="app-logo animate-pulse" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="#eab308" />
            <circle cx="12" cy="12" r="4" fill="#eab308" />
          </svg>
          <span className="logo-text">AURA <span className="logo-thin">Weather</span></span>
        </div>
        
        {isOffline && (
          <div className="offline-badge animate-bounce">
            <span className="dot"></span> Offline
          </div>
        )}
      </div>

      <div className="navbar-right">
        {/* Favorites Dropdown */}
        {favorites.length > 0 && (
          <div className="fav-dropdown-container">
            <button 
              className={`nav-btn fav-btn-trigger ${showFavDropdown ? 'active' : ''}`}
              onClick={() => setShowFavDropdown(!showFavDropdown)}
              title="Favorite Cities"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="star-icon">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              Favorites ({favorites.length})
            </button>
            
            {showFavDropdown && (
              <ul className="fav-dropdown-menu">
                {favorites.map((city, idx) => (
                  <li key={idx} className="fav-item">
                    <button 
                      onClick={() => {
                        onSelectFavorite(city);
                        setShowFavDropdown(false);
                      }}
                      className="fav-item-btn"
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Temperature Unit Toggle */}
        <button 
          className="nav-btn unit-toggle"
          onClick={toggleUnit}
          title="Toggle Unit (Keyboard: U)"
        >
          {unit === 'metric' ? '°C' : '°F'}
        </button>

        {/* Light / Dark Mode Toggle */}
        <button 
          className="nav-btn theme-toggle"
          onClick={toggleTheme}
          title="Toggle Theme (Keyboard: D)"
        >
          {theme === 'dark' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
