import React, { useState, useEffect, useRef } from 'react';
import $ from 'jquery';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Searchbar from './components/Searchbar';
import Weathercard from './components/Weathercard';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import Footer from './components/Footer';
import WeatherIcons from './components/WeatherIcons';

import { fetchWeatherData } from './components/api';
import { useOffline } from './hooks/useOffline';
import { getWeatherConditionClass } from './utils/weatherUtils';
import { REFRESH_INTERVAL } from './components/config';

import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {

  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Weathercard" element={<Weathercard/>}/>
        <Route path="/WeatherDetails" element={<WeatherDetails/>}/>
        <Route path="/Forecast" element={<Forecast/>}/>
        <Route path="/Loader" element={<Loader/>}/>
        <Route path="/ErrorMessage" element={<ErrorMessage/>}/>
        <Route path="/Footer" element={<Footer/>}/>
        <Route path="/Navbar" element={<Navbar/>}/>
        <Route path="/Searchbar" element={<Searchbar/>}/>
        <Route path="/WeatherIcons" element={<WeatherIcons/>}/>
      
        
        </Routes></HashRouter>
    </>
  );
}

export default App;

