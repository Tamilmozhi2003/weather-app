import $ from 'jquery';
import { OPENWEATHER_API_KEY } from './config';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Help helper to check if key is empty/placeholder
const hasApiKey = () => {
  return typeof OPENWEATHER_API_KEY === 'string' && OPENWEATHER_API_KEY.trim() !== '';
};


/**
 * Hash function to generate deterministic values for mock data based on city name.
 * This makes the mock experience consistent (e.g., "Paris" always returns similar weather).
 */
const hashCode = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

// Pre-defined weather profiles for the mock generator
const WEATHER_PROFILES = [
  { main: 'Clear', desc: 'clear sky', tempOffset: 12, humidity: 45, wind: 3.5, clouds: 5, icon: '01d', cond: 'sunny' },
  { main: 'Clouds', desc: 'scattered clouds', tempOffset: 5, humidity: 65, wind: 4.2, clouds: 40, icon: '03d', cond: 'cloudy' },
  { main: 'Rain', desc: 'moderate rain', tempOffset: -2, humidity: 85, wind: 6.8, clouds: 90, icon: '10d', cond: 'rainy' },
  { main: 'Snow', desc: 'light snow', tempOffset: -12, humidity: 80, wind: 5.1, clouds: 95, icon: '13d', cond: 'snowy' },
  { main: 'Thunderstorm', desc: 'thunderstorm with rain', tempOffset: 2, humidity: 90, wind: 12.5, clouds: 100, icon: '11d', cond: 'thunderstorm' },
  { main: 'Atmosphere', desc: 'foggy mist', tempOffset: 1, humidity: 95, wind: 1.5, clouds: 75, icon: '50d', cond: 'foggy' }
];

/**
 * Generate highly realistic mock data for current weather, forecast, and air pollution.
 */
export const getMockWeather = (cityName, units = 'metric') => {
  const hash = hashCode(cityName || 'London');
  const profile = WEATHER_PROFILES[hash % WEATHER_PROFILES.length];
  
  // Deterministic temp between 5 and 35 C (or Fahrenheit equivalents)
  let baseTemp = 10 + (hash % 26); // 10 to 36
  if (profile.main === 'Snow') baseTemp = -8 + (hash % 10); // -8 to 1
  if (profile.main === 'Clear') baseTemp = 22 + (hash % 13); // 22 to 34
  
  const isCelsius = units === 'metric';
  const convertTemp = (c) => isCelsius ? c : Math.round((c * 9/5) + 32);
  
  const temp = convertTemp(baseTemp);
  const feelsLike = convertTemp(baseTemp + (profile.main === 'Rain' ? -3 : 2));
  const tempMin = convertTemp(baseTemp - (2 + (hash % 4)));
  const tempMax = convertTemp(baseTemp + (2 + (hash % 4)));
  
  const lat = 30 + (hash % 30);
  const lon = -10 - (hash % 30);

  const currentWeather = {
    coord: { lat, lon },
    weather: [{
      id: profile.main === 'Clear' ? 800 : (profile.main === 'Clouds' ? 802 : (profile.main === 'Rain' ? 501 : (profile.main === 'Snow' ? 601 : (profile.main === 'Thunderstorm' ? 201 : 741)))),
      main: profile.main,
      description: profile.desc,
      icon: profile.icon
    }],
    main: {
      temp,
      feels_like: feelsLike,
      temp_min: tempMin,
      temp_max: tempMax,
      pressure: 1008 + (hash % 15),
      humidity: profile.humidity
    },
    visibility: profile.main === 'Atmosphere' ? 1200 : 10000,
    wind: {
      speed: parseFloat((profile.wind + (hash % 5) / 10).toFixed(1)),
      deg: hash % 360
    },
    clouds: {
      all: profile.clouds
    },
    sys: {
      country: ['US', 'GB', 'FR', 'DE', 'JP', 'IN', 'AU', 'CA'][hash % 8],
      sunrise: Math.floor(Date.now() / 1000) - 20000,
      sunset: Math.floor(Date.now() / 1000) + 20000
    },
    name: cityName.charAt(0).toUpperCase() + cityName.slice(1),
    timezone: 3600 * (hash % 5 - 2),
    dt: Math.floor(Date.now() / 1000)
  };

  // Generate 5-day forecast (1 entry per day, for 5 days)
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date();
  
  const forecastList = Array.from({ length: 5 }, (_, index) => {
    const forecastDate = new Date();
    forecastDate.setDate(today.getDate() + index);
    
    const dayHash = hash + index;
    const dayProfile = WEATHER_PROFILES[dayHash % WEATHER_PROFILES.length];
    
    let dayBaseTemp = baseTemp + (dayHash % 7) - 3;
    if (dayProfile.main === 'Snow') dayBaseTemp = -5 + (dayHash % 6);
    
    const dayTemp = convertTemp(dayBaseTemp);
    const dayTempMin = convertTemp(dayBaseTemp - 2);
    const dayTempMax = convertTemp(dayBaseTemp + 3);

    return {
      dt: Math.floor(forecastDate.getTime() / 1000),
      dt_txt: forecastDate.toISOString().replace('T', ' ').substring(0, 19),
      main: {
        temp: dayTemp,
        temp_min: dayTempMin,
        temp_max: dayTempMax,
        pressure: 1010 + (dayHash % 10),
        humidity: dayProfile.humidity
      },
      weather: [{
        id: dayProfile.main === 'Clear' ? 800 : (dayProfile.main === 'Clouds' ? 802 : (dayProfile.main === 'Rain' ? 501 : 601)),
        main: dayProfile.main,
        description: dayProfile.desc,
        icon: dayProfile.icon
      }],
      clouds: { all: dayProfile.clouds },
      wind: { speed: dayProfile.wind, deg: dayHash % 360 }
    };
  });

  const forecast = {
    list: forecastList,
    city: {
      name: currentWeather.name,
      country: currentWeather.sys.country,
      sunrise: currentWeather.sys.sunrise,
      sunset: currentWeather.sys.sunset
    }
  };

  // Generate air pollution
  const airPollution = {
    list: [{
      main: {
        aqi: (hash % 5) + 1 // 1 to 5 index
      },
      components: {
        co: 200 + (hash % 100),
        no: 0.1,
        no2: 2.5 + (hash % 5),
        o3: 40 + (hash % 40),
        so2: 1.2,
        pm2_5: 5.5 + (hash % 15),
        pm10: 10.0 + (hash % 20),
        nh3: 0.5
      }
    }]
  };

  return { currentWeather, forecast, airPollution, isMock: true };
};

/**
 * Fetch all weather details (Current Weather, 5-Day Forecast, Air Quality) in parallel.
 * Falls back to mock data if the key is empty or API call fails.
 */
export const fetchWeatherData = async (searchParam, units = 'metric') => {
  // If searchParam is an object, it represents { lat, lon }
  const isCoords = typeof searchParam === 'object' && searchParam.lat && searchParam.lon;
  
  if (!hasApiKey()) {
    // Delay simulation to feel like a real request
    await new Promise(resolve => setTimeout(resolve, 800));
    const queryName = isCoords ? 'Current Location' : searchParam;
    return getMockWeather(queryName, units);
  }

  try {
    let currentUrl = '';
    if (isCoords) {
      currentUrl = `${BASE_URL}/weather?lat=${searchParam.lat}&lon=${searchParam.lon}&units=${units}&appid=${OPENWEATHER_API_KEY}`;
    } else {
      currentUrl = `${BASE_URL}/weather?q=${encodeURIComponent(searchParam)}&units=${units}&appid=${OPENWEATHER_API_KEY}`;
    }

    // 1. Fetch current weather to get coordinates
    const weatherData = await $.get(currentUrl);
    const { lat, lon } = weatherData.coord;

    // 2. Fetch Forecast and Air Pollution in parallel using coords
    const forecastUrl = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${OPENWEATHER_API_KEY}`;
    const airQualityUrl = `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`;

    const [forecastRes, airQualityRes] = await Promise.all([
      $.get(forecastUrl),
      $.get(airQualityUrl).catch(() => null) // Air quality can fail gracefully
    ]);

    // Format forecast to get 1 representative forecast per day
    // The API returns 3-hour forecasts (40 intervals). We can group them by day.
    const formattedForecast = processForecast(forecastRes);

    return {
      currentWeather: weatherData,
      forecast: formattedForecast,
      airPollution: airQualityRes,
      isMock: false
    };
  } catch (error) {
    console.warn('Weather API failed, falling back to mock data:', error);
    
    // Check if it is an invalid city error (404) or API Auth error (401)
    if (error.status === 404) {
      throw new Error(error.responseJSON?.message || 'City not found');
    }
    
    // For 401 or network errors, let's fall back to mock data if it was city search
    const queryName = isCoords ? 'Current Location' : searchParam;
    return getMockWeather(queryName, units);
  }
};

/**
 * Filter 5-day / 3-hour forecast to extract 1 record per day (closest to midday).
 */
const processForecast = (forecastData) => {
  const processedList = [];
  const datesSeen = new Set();

  for (const item of forecastData.list) {
    const dateStr = item.dt_txt.split(' ')[0]; // YYYY-MM-DD
    const hour = item.dt_txt.split(' ')[1]; // HH:MM:SS
    
    // We try to pick the forecast around 12:00 or 15:00, or the first one we see for the day
    if (!datesSeen.has(dateStr) && (hour.startsWith('12:') || hour.startsWith('15:') || processedList.length < 5)) {
      processedList.push(item);
      datesSeen.add(dateStr);
    }
    
    // Stop once we have 5 days of forecast
    if (processedList.length === 5) break;
  }

  // Fallback: if we didn't collect 5 days (e.g. at the end of the lists), grab distinct days
  if (processedList.length < 5) {
    for (const item of forecastData.list) {
      const dateStr = item.dt_txt.split(' ')[0];
      if (!datesSeen.has(dateStr)) {
        processedList.push(item);
        datesSeen.add(dateStr);
      }
      if (processedList.length === 5) break;
    }
  }

  return {
    ...forecastData,
    list: processedList
  };
};
