import React from 'react';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <p className="copyright">
          © {new Date().getFullYear()} <strong>AURA Weather</strong>. Powered by <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer" className="api-link">OpenWeatherMap API</a>.
        </p>
        <div className="shortcuts-legend">
          <span className="shortcut-title">Shortcuts:</span>
          <span className="key-badge">/</span> Focus Search
          <span className="key-badge">U</span> Toggle Unit
          <span className="key-badge">D</span> Toggle Theme
          <span className="key-badge">L</span> Geolocation
        </div>
      </div>
    </footer>
  );
}
