import React, { useEffect, useRef } from 'react';
import $ from 'jquery';
import { WeatherIcon } from './WeatherIcons';
import { formatLocalTime } from '../utils/weatherUtils';

export default function Forecast({ forecast, timezone, unit }) {
  const containerRef = useRef(null);

  // jQuery Animation: Staggered slideDown + fadeIn for forecast cards on data updates
  useEffect(() => {
    if (forecast && forecast.list && containerRef.current) {
      const cards = $(containerRef.current).find('.forecast-card');
      
      // Reset animations
      cards.hide().css({ opacity: 0 });

      // Cascading stagger slide animation
      cards.each(function(index) {
        $(this)
          .delay(index * 100)
          .slideDown(350)
          .animate(
            { opacity: 1 },
            { queue: false, duration: 350 }
          );
      });
    }
  }, [forecast]);

  if (!forecast || !forecast.list) return null;

  return (
    <div className="forecast-section">
      <h3 className="section-title">5-Day Forecast</h3>
      
      <div ref={containerRef} className="forecast-grid">
        {forecast.list.map((dayData, index) => {
          const { dt, main, weather } = dayData;
          const dayName = index === 0 ? 'Today' : formatLocalTime(dt, timezone, 'dayOnly');
          const dateStr = formatLocalTime(dt, timezone, 'dateOnly');
          const minTemp = Math.round(main.temp_min);
          const maxTemp = Math.round(main.temp_max);
          const conditionMain = weather[0]?.main || 'Clear';
          const iconCode = weather[0]?.icon || '01d';

          return (
            <div 
              key={index} 
              className="forecast-card glassmorphism"
              style={{ display: 'none', opacity: 0 }} // Start hidden so jQuery can animate it
            >
              <div className="forecast-day-name">{dayName}</div>
              <div className="forecast-date">{dateStr}</div>
              
              <div className="forecast-icon-wrapper">
                <WeatherIcon conditionCode={iconCode} size={50} className="forecast-svg" />
              </div>
              
              <div className="forecast-temp-range">
                <span className="max-temp" title="Maximum Temperature">{maxTemp}°</span>
                <span className="temp-bar"></span>
                <span className="min-temp" title="Minimum Temperature">{minTemp}°</span>
              </div>
              
              <div className="forecast-condition">{conditionMain}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
