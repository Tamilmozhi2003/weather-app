import React, { useState, useEffect, useRef } from "react";
import $ from "jquery";

import Navbar from "./Navbar";
import Searchbar from "./Searchbar";
import Weathercard from "./Weathercard";
import WeatherDetails from "./WeatherDetails";
import Forecast from "./Forecast";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";
import Footer from "./Footer";

import { fetchWeatherData } from "./api";
import { useOffline } from "../hooks/useOffline";
import { getWeatherConditionClass } from "../utils/weatherUtils";
import { REFRESH_INTERVAL } from "./config";

export default function Home() {
  const [unit, setUnit] = useState(
    () => localStorage.getItem("aura_unit") || "metric"
  );

  const [theme, setTheme] = useState(
    () => localStorage.getItem("aura_theme") || "dark"
  );

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("aura_favorites")) || [];
    } catch {
      return [];
    }
  });

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("aura_recent")) || [];
    } catch {
      return [];
    }
  });

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airPollution, setAirPollution] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCityQuery, setCurrentCityQuery] = useState(null);
  const [shortcutToast, setShortcutToast] = useState("");

  const searchRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  const isOffline = useOffline();

  const showShortcutToast = (msg) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    setShortcutToast(msg);

    toastTimeoutRef.current = setTimeout(() => {
      setShortcutToast("");
    }, 2200);
  };

  useEffect(() => {
    $("html").attr("data-theme", theme);
    localStorage.setItem("aura_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(
      "aura_favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(
      "aura_recent",
      JSON.stringify(recentSearches)
    );
  }, [recentSearches]);

  const fetchData = async (
    searchParam,
    targetUnit = unit,
    silent = false
  ) => {
    if (isOffline) {
      setError(
        "You are currently offline. Please check your internet connection."
      );
      return;
    }

    if (!silent) setLoading(true);

    setError(null);
    const startTime = Date.now();

    try {
      const data = await fetchWeatherData(
        searchParam,
        targetUnit
      );

      setWeather(data.currentWeather);
      setForecast(data.forecast);
      setAirPollution(data.airPollution);
      setCurrentCityQuery(searchParam);

      if (typeof searchParam === "string") {
        const city =
          searchParam.charAt(0).toUpperCase() +
          searchParam.slice(1).toLowerCase();

        localStorage.setItem("aura_last_search", city);

        setRecentSearches((prev) => {
          const filtered = prev.filter(
            (c) => c.toLowerCase() !== city.toLowerCase()
          );

          return [city, ...filtered].slice(0, 5);
        });
      } else {
        localStorage.setItem(
          "aura_last_search",
          "Current Location"
        );
      }
    } catch (err) {
      console.error(err);
      setError(
        err.message ||
          "Unable to fetch weather. Please try again."
      );
    } finally {
      if (!silent) {
        const elapsedTime = Date.now() - startTime;
        const minDuration = 3000; // 3 seconds
        if (elapsedTime < minDuration) {
          setTimeout(() => {
            setLoading(false);
          }, minDuration - elapsedTime);
        } else {
          setLoading(false);
        }
      }
    }
  };

  const handleGeoSearch = (isInitial = false) => {
    if (!navigator.geolocation) {
      if (!isInitial) {
        setError(
          "Geolocation is not supported by your browser."
        );
      }

      fetchData("London", unit);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        };

        fetchData(coords, unit);

        if (!isInitial) {
          showShortcutToast(
            "Found Geolocation coordinates"
          );
        }
      },
      () => {
        if (!isInitial) {
          setError(
            "Location access denied. Please type a city name in search."
          );
        }

        if (isInitial) {
          fetchData("London", unit);
        }
      }
    );
  };

  useEffect(() => {
    const lastSearch = localStorage.getItem(
      "aura_last_search"
    );

    if (
      lastSearch &&
      lastSearch !== "Current Location"
    ) {
      fetchData(lastSearch, unit);
    } else {
      handleGeoSearch(true);
    }
  }, []);

  useEffect(() => {
    if (!currentCityQuery) return;

    const interval = setInterval(() => {
      fetchData(currentCityQuery, unit, true);
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [currentCityQuery, unit]);

  const toggleUnit = () => {
    const nextUnit =
      unit === "metric" ? "imperial" : "metric";

    setUnit(nextUnit);

    localStorage.setItem("aura_unit", nextUnit);

    showShortcutToast(
      `Unit changed to ${
        nextUnit === "metric"
          ? "Celsius (°C)"
          : "Fahrenheit (°F)"
      }`
    );

    if (currentCityQuery) {
      fetchData(currentCityQuery, nextUnit);
    }
  };

  const toggleTheme = () => {
    const nextTheme =
      theme === "dark" ? "light" : "dark";

    setTheme(nextTheme);

    showShortcutToast(
      `Theme changed to ${nextTheme.toUpperCase()}`
    );
  };

  const handleToggleFavorite = (cityName) => {
    const city = cityName.trim();

    if (
      favorites.some(
        (f) =>
          f.toLowerCase() === city.toLowerCase()
      )
    ) {
      setFavorites((prev) =>
        prev.filter(
          (f) =>
            f.toLowerCase() !== city.toLowerCase()
        )
      );

      showShortcutToast(
        `${city} removed from favorites`
      );
    } else {
      setFavorites((prev) => [...prev, city]);

      showShortcutToast(
        `${city} added to favorites`
      );
    }
  };

  const handleSelectFavorite = (city) => {
    fetchData(city, unit);
  };

  const handleClearHistory = () => {
    setRecentSearches([]);
    showShortcutToast("History cleared");
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const active = document.activeElement;

      if (
        active &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA")
      ) {
        if (e.key === "Escape") {
          active.blur();
        }

        return;
      }

      if (e.key === "/") {
        e.preventDefault();
        searchRef.current?.focus();
      }

      if (e.key.toLowerCase() === "u") {
        toggleUnit();
      }

      if (e.key.toLowerCase() === "d") {
        toggleTheme();
      }

      if (e.key.toLowerCase() === "l") {
        handleGeoSearch();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [unit, theme, currentCityQuery]);

  const weatherClass = weather
    ? getWeatherConditionClass(
        weather.weather[0]?.id,
        weather.weather[0]?.icon
      )
    : "sunny";

  return (
    <div
      className={`weather-app-container ${weatherClass}`}
    >
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <Loader loading={loading} />

      <div className="dashboard-wrapper">
        <Navbar
          unit={unit}
          toggleUnit={toggleUnit}
          theme={theme}
          toggleTheme={toggleTheme}
          favorites={favorites}
          onSelectFavorite={handleSelectFavorite}
          isOffline={isOffline}
        />

        <ErrorMessage
          message={error}
          onClose={() => setError(null)}
        />

        <Searchbar
          onSearch={(query) =>
            fetchData(query, unit)
          }
          onGeoSearch={() =>
            handleGeoSearch(false)
          }
          recentSearches={recentSearches}
          onClearHistory={handleClearHistory}
          searchRef={searchRef}
        />

        {weather && (
          <>
            <div className="weather-main-grid">
              <Weathercard
                data={weather}
                unit={unit}
                isFavorite={favorites.some(
                  (f) =>
                    f.toLowerCase() ===
                    weather.name.toLowerCase()
                )}
                onToggleFavorite={
                  handleToggleFavorite
                }
              />

              <WeatherDetails
                currentWeather={weather}
                airPollution={airPollution}
                unit={unit}
              />
            </div>

            <Forecast
              forecast={forecast}
              timezone={weather.timezone}
              unit={unit}
            />
          </>
        )}
      </div>

      <Footer />

      {shortcutToast && (
        <div className="shortcut-toast glassmorphism">
          {shortcutToast}
        </div>
      )}
    </div>
  );
}