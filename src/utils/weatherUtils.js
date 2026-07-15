/**
 * Format timestamp using the target city's timezone offset (in seconds).
 * Ensures current time, sunrise, and sunset represent local conditions, not client settings.
 */
export const formatLocalTime = (timestamp, timezoneOffsetSeconds, format = 'short') => {
  // Compute local date as a UTC date by shifting UTC timestamp with the offset
  const utcDate = new Date((timestamp + timezoneOffsetSeconds) * 1000);
  
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const dayName = days[utcDate.getUTCDay()];
  const monthName = months[utcDate.getUTCMonth()];
  const date = utcDate.getUTCDate();
  const year = utcDate.getUTCFullYear();
  
  let hours = utcDate.getUTCHours();
  const minutes = String(utcDate.getUTCMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // convert 0 to 12
  
  if (format === 'timeOnly') {
    return `${hours}:${minutes} ${ampm}`;
  } else if (format === 'dayOnly') {
    return dayName;
  } else if (format === 'dateOnly') {
    return `${monthName} ${date}, ${year}`;
  }
  
  return `${dayName}, ${monthName} ${date}, ${year} | ${hours}:${minutes} ${ampm}`;
};

/**
 * Convert wind degree heading to standard compass string (e.g. NNE, SSW).
 */
export const getWindDirection = (deg) => {
  if (deg === undefined || deg === null) return 'N/A';
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const val = Math.floor((deg / 22.5) + 0.5);
  return directions[val % 16];
};

/**
 * Get visual details and descriptions for Air Quality Index (1-5 scale).
 */
export const getAqiInfo = (aqi) => {
  const info = {
    1: { label: 'Good', color: '#10b981', desc: 'Satisfactory air quality; little/no health risk.' },
    2: { label: 'Fair', color: '#84cc16', desc: 'Acceptable quality; minor risk for sensitive groups.' },
    3: { label: 'Moderate', color: '#eab308', desc: 'Sensitive groups may experience health effects.' },
    4: { label: 'Poor', color: '#f97316', desc: 'Everyone may begin to experience health effects.' },
    5: { label: 'Very Poor', color: '#ef4444', desc: 'Health warning of emergency conditions; dangerous.' }
  };
  return info[aqi] || { label: 'Unknown', color: '#9ca3af', desc: 'No data available.' };
};

/**
 * Estimate UV Index based on weather code, clouds, temperatures, and local hour.
 * Since v2.5 Current Weather API does not bundle UV index, this provides an accurate approximation.
 */
export const estimateUvIndex = (weatherId, clouds, temp, timezoneOffsetSeconds) => {
  const localDate = new Date((Date.now() / 1000 + timezoneOffsetSeconds) * 1000);
  const hour = localDate.getUTCHours();
  
  // Night or dusk/dawn UV is zero
  if (hour < 6 || hour > 18) return 0;
  
  let baseUv = 0;
  // Peak midday solar intensity
  if (hour >= 11 && hour <= 14) baseUv = 10;
  else if (hour === 10 || hour === 15) baseUv = 7.5;
  else if (hour === 9 || hour === 16) baseUv = 4.5;
  else if (hour === 8 || hour === 17) baseUv = 2.0;
  else baseUv = 0.8;
  
  // Clouds diffuse UV radiation
  const cloudFactor = Math.max(0.15, (100 - clouds * 0.8) / 100);
  let uv = baseUv * cloudFactor;
  
  // Extreme storm clouds block even more
  if (weatherId < 600) uv *= 0.7; // Rain/Storm
  
  // Adjust for temp (seasonal indicator)
  if (temp < 10) uv *= 0.6;
  if (temp < 0) uv *= 0.3;
  
  return parseFloat(uv.toFixed(1));
};

/**
 * Get descriptive category for UV index value.
 */
export const getUvInfo = (uv) => {
  if (uv <= 2.9) return { label: 'Low', color: '#10b981', level: 'low' };
  if (uv <= 5.9) return { label: 'Moderate', color: '#eab308', level: 'moderate' };
  if (uv <= 7.9) return { label: 'High', color: '#f97316', level: 'high' };
  if (uv <= 10.9) return { label: 'Very High', color: '#ef4444', level: 'very-high' };
  return { label: 'Extreme', color: '#8b5cf6', level: 'extreme' };
};

/**
 * Return general background condition name matching css class rules
 */
export const getWeatherConditionClass = (weatherId, iconCode) => {
  if (!weatherId) return 'sunny';
  
  // Determine if it is night based on icon suffix 'n'
  const isNight = iconCode && iconCode.endsWith('n');
  
  // OpenWeatherMap ID groupings
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if (weatherId >= 300 && weatherId < 600) return 'rainy';
  if (weatherId >= 600 && weatherId < 700) return 'snowy';
  if (weatherId >= 700 && weatherId < 800) return 'foggy';
  if (weatherId === 800) return isNight ? 'night' : 'sunny';
  if (weatherId > 800) return isNight ? 'night' : 'cloudy';
  
  return 'sunny';
};
