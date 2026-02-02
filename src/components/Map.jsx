import React from "react";

const Map = ({ latitude, longitude }) => {
  return (
    <div className="map-container">
      🌍 Mapa será renderizado aqui (Lat: {latitude}, Lng: {longitude}).
      {/* Leaflet ou Mapbox será integrado aqui */}
    </div>
  );
};

export default Map;
        