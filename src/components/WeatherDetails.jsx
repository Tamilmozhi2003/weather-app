import React from 'react';
import {
  ThermometerIcon,
  HumidityIcon,
  WindIcon,
  BarometerIcon,
  EyeIcon,
  SunriseIcon,
  SunsetIcon,
  UvIcon,
  AqiIcon
} from './WeatherIcons';
import {
  getWindDirection,
  getAqiInfo,
  estimateUvIndex,
  getUvInfo,
  formatLocalTime
} from '../utils/weatherUtils';

export default function WeatherDetails({ currentWeather, airPollution, unit }) {
  if (!currentWeather) return null;

  const { main, wind, visibility, sys, clouds, timezone, weather } = currentWeather;

  const isMetric = unit === 'metric';
  const speedUnit = isMetric ? 'm/s' : 'mph';
  const distanceUnit = isMetric ? 'km' : 'mi';

  // Format details
  const feelsLike = Math.round(main.feels_like);
  const tempMin = Math.round(main.temp_min);
  const tempMax = Math.round(main.temp_max);
  const humidity = main.humidity;
  const windSpeed = wind.speed;
  const windDirection = getWindDirection(wind.deg);
  const pressure = main.pressure;

  // Convert visibility (meters) to km/mi
  const visibilityVal = isMetric
    ? (visibility / 1000).toFixed(1)
    : (visibility / 1609.34).toFixed(1);

  // Sunrise/Sunset shifting timezone correctly
  const sunriseStr = formatLocalTime(sys.sunrise, timezone, 'timeOnly');
  const sunsetStr = formatLocalTime(sys.sunset, timezone, 'timeOnly');

  // Estimate UV Index
  const weatherId = weather[0]?.id || 800;
  const uvVal = estimateUvIndex(weatherId, clouds.all, main.temp, timezone);
  const uvInfo = getUvInfo(uvVal);

  // AQI information
  const aqiVal = airPollution?.list?.[0]?.main?.aqi;
  const aqiInfo = getAqiInfo(aqiVal);

  return (
    <div className="weather-details-grid">
      {/* Feels Like & Min/Max */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <ThermometerIcon size={18} />
          <span>Thermal Comfort</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value">{feelsLike}°</div>
          <div className="tile-sub-text">Feels like</div>
          <div className="tile-footer-info">
            Low: <span>{tempMin}°</span> | High: <span>{tempMax}°</span>
          </div>
        </div>
      </div>

      {/* Humidity */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <HumidityIcon size={18} />
          <span>Humidity</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value">{humidity}%</div>
          <div className="tile-sub-text">Moisture levels</div>
          <div className="tile-footer-info">
            Clouds cover: <span>{clouds.all}%</span>
          </div>
        </div>
      </div>

      {/* Wind */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <WindIcon size={18} />
          <span>Wind Conditions</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value">
            {windSpeed} <span className="value-unit">{speedUnit}</span>
          </div>
          <div className="tile-sub-text">Direction: {windDirection} ({wind.deg}°)</div>
          <div className="tile-footer-info">
            Air flow: <span>{windSpeed > 8 ? 'Breezy' : 'Gentle'}</span>
          </div>
        </div>
      </div>

      {/* Barometer Pressure */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <BarometerIcon size={18} />
          <span>Atmospheric Pressure</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value">
            {pressure} <span className="value-unit">hPa</span>
          </div>
          <div className="tile-sub-text">Barometer</div>
          <div className="tile-footer-info">
            Trend: <span>{pressure > 1013 ? 'High' : 'Low'} pressure</span>
          </div>
        </div>
      </div>

      {/* Visibility */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <EyeIcon size={18} />
          <span>Visibility</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value">
            {visibilityVal} <span className="value-unit">{distanceUnit}</span>
          </div>
          <div className="tile-sub-text">Sight index</div>
          <div className="tile-footer-info">
            Status: <span>{visibility > 5000 ? 'Clear range' : 'Misted range'}</span>
          </div>
        </div>
      </div>

      {/* Sunrise & Sunset */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <SunriseIcon size={18} />
          <span>Sun Cycles</span>
        </div>
        <div className="tile-content sun-cycle-layout">
          <div className="sun-cycle-item">
            <span className="sun-cycle-label">Sunrise</span>
            <span className="sun-cycle-time">{sunriseStr}</span>
          </div>
          <div className="sun-cycle-divider"></div>
          <div className="sun-cycle-item">
            <span className="sun-cycle-label">Sunset</span>
            <span className="sun-cycle-time">{sunsetStr}</span>
          </div>
        </div>
      </div>

      {/* UV Index */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <UvIcon size={18} />
          <span>Solar UV Index</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value" style={{ color: uvInfo.color }}>
            {uvVal}
          </div>
          <div className="tile-sub-text" style={{ color: uvInfo.color, fontWeight: 600 }}>
            {uvInfo.label} exposure
          </div>
          <div className="tile-footer-info">
            Protection: <span>{uvVal >= 3 ? 'Sunscreen recommended' : 'Low risk'}</span>
          </div>
        </div>
      </div>

      {/* Air Quality Index */}
      <div className="detail-tile glassmorphism animate-fade-in">
        <div className="tile-header">
          <AqiIcon size={18} />
          <span>Air Quality Index (AQI)</span>
        </div>
        <div className="tile-content">
          <div className="tile-main-value" style={{ color: aqiInfo.color }}>
            {aqiVal || 'N/A'}
          </div>
          <div className="tile-sub-text" style={{ color: aqiInfo.color, fontWeight: 600 }}>
            {aqiInfo.label}
          </div>
          <div className="tile-footer-info text-truncate" title={aqiInfo.desc}>
            {aqiInfo.desc}
          </div>
        </div>
      </div>
    </div>
  );
}
