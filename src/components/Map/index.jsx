import React, { useState } from 'react';
import { GoogleMap, Marker, InfoWindow } from '@react-google-maps/api';
import mapStyles from './mapStyles';
import './style.css';

const Map = ({ markers, onMapDblClick, onMarkerRightClick }) => {
  const [selected, setSelected] = useState(null);

  const icons = {
    padrao: { url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png" },
    ensino: { url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png" },
    turismo: { url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png" },
    outros: { url: "https://maps.google.com/mapfiles/ms/icons/yellow-dot.png" },
  };

  return (
    <div id="map-container">
      <GoogleMap
        mapContainerClassName="map"
        center={{ lat: -3.74, lng: -38.53 }}
        zoom={13}
        options={{ disableDefaultUI: true, styles: mapStyles }}
        onDblClick={onMapDblClick}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.time.toISOString()}
            position={{ lat: marker.lat, lng: marker.lng }}
            title={marker.name}
            icon={icons[marker.type] || icons.padrao}
            onClick={() => setSelected(marker)}
            onRightClick={() => onMarkerRightClick(marker)}
          />
        ))}

        {selected ? (
          <InfoWindow
            position={{ lat: selected.lat, lng: selected.lng }}
            onCloseClick={() => setSelected(null)}
          >
            <div><h4>{selected.name}</h4><p>{selected.desc}</p></div>
          </InfoWindow>
        ) : null}
      </GoogleMap>
    </div>
  );
};

export default Map;