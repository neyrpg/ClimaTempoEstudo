import React, { useEffect, useState } from "react";
import Map from "../components/Map";
import WeatherCard from "../components/WeatherCard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import axios from "axios";

const Dashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState({ latitude: null, longitude: null });

  // Use browser geolocation to fetch coordinates
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });

        // Fetch weather data based on coordinates
        axios
          .get(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`
          )
          .then((response) => setWeatherData(response.data))
          .catch((err) => console.error("Error fetching weather data:", err));
      },
      (err) => console.error("Error getting geolocation:", err),
      { enableHighAccuracy: true }
    );
  }, []);

  return (
    <div className="dashboard">
      <Header />
      {location.latitude && weatherData ? (
        <>
          <Map latitude={location.latitude} longitude={location.longitude} />
          <div className="weather-cards">
            {weatherData.daily.time.map((date, index) => (
              <WeatherCard
                key={date}
                date={date}
                maxTemp={weatherData.daily.temperature_2m_max[index]}
                rainChance={weatherData.daily.precipitation_probability_max[index]}
              />
            ))}
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
      <Footer />
    </div>
  );
};

export default Dashboard;
        