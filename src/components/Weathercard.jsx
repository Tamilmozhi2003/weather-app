import React, { useEffect, useRef } from 'react';
import $ from 'jquery';
import { WeatherIcon } from './WeatherIcons';
import { formatLocalTime } from '../utils/weatherUtils';

export default function Weathercard({
  data,
  unit,
  isFavorite,
  onToggleFavorite
}) {
  const cardRef = useRef(null);

  // jQuery Animation: Smooth fade-in of the weather card on data update
  useEffect(() => {
    if (data && cardRef.current) {
      $(cardRef.current)
        .stop(true, true)
        .hide()
        .fadeIn(700);
    }
  }, [data]);

  if (!data) return null;

  const { name, sys, main, weather, timezone, dt } = data;
  const tempVal = Math.round(main.temp);
  const condition = weather[0]?.main || 'Clear';
  const description = weather[0]?.description || 'Clear sky';
  const iconCode = weather[0]?.icon || '01d';

  // Format local date and time for the city timezone
  const formattedTime = formatLocalTime(dt, timezone);

  const handleFavClick = () => {
    onToggleFavorite(name);
    // jQuery visual pulse effect on favorite star button
    $('.fav-star-btn').addClass('pulse-active');
    setTimeout(() => $('.fav-star-btn').removeClass('pulse-active'), 300);
  };

  return (
    <div ref={cardRef} className="main-weather-card glassmorphism">
      <div className="card-top">
        <div className="city-info-group">
          <h2 className="city-name">
            {name}
            <span className="country-code">{sys.country}</span>
          </h2>
          <p className="local-time">{formattedTime}</p>
        </div>

        {/* Favorite Bookmark Button */}
        <button
          onClick={handleFavClick}
          className={`fav-star-btn ${isFavorite ? 'is-fav' : ''}`}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      </div>

      <div className="card-middle">
        <div className="icon-display">
          <WeatherIcon conditionCode={iconCode} size={110} className="animated-weather-svg" />
        </div>
        <div className="temp-display">
          <span className="current-temp">{tempVal}</span>
          <span className="temp-unit">{unit === 'metric' ? '°C' : '°F'}</span>
        </div>
      </div>

      <div className="card-bottom">
        <div className="condition-pill">
          <span className="condition-main">{condition}</span>
          <span className="divider">•</span>
          <span className="condition-desc">{description}</span>
        </div>
      </div>
    </div>
  );
}
