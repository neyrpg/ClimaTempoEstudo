import React from "react";

const WeatherCard = ({ date, maxTemp, rainChance }) => {
  return (
    <div className="weather-card">
      <h4>{date}</h4>
      <p>🌡️ Máxima: {maxTemp}°C</p>
      <p>🌧️ Chance de chuva: {rainChance}%</p>
    </div>
  );
};

export default WeatherCard;
        