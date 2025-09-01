import React, { useState, useCallback } from 'react';
import { useJsApiLoader } from '@react-google-maps/api';
import Header from './components/Header';
import InfoPanel from './components/InfoPanel';
import Map from './components/Map';
import './App.css';

function App() {
  const [markers, setMarkers] = useState([]);
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ['places'],
    language: 'pt-br',
  });

  const addMarker = useCallback((data) => setMarkers((current) => [...current, data]), []);

  const handleMapDblClick = useCallback((e) => {
    const name = prompt("Nome do ponto:");
    if (!name) return;
    const desc = prompt("Descrição do ponto:");
    addMarker({ lat: e.latLng.lat(), lng: e.latLng.lng(), name, desc, type: 'padrao', time: new Date() });
  }, [addMarker]);

  const handleMarkerRightClick = useCallback((markerToRemove) => {
    if (window.confirm("Deseja remover este ponto?")) {
      setMarkers((current) => current.filter((m) => m.time !== markerToRemove.time));
    }
  }, []);

  if (loadError) return <div>Erro ao carregar o mapa. Verifique a chave de API e as restrições no Google Cloud Console.</div>;

  return (
    <div className="app-container">
      <Header />
      <div id="container">
        <InfoPanel addMarker={addMarker} />
        {isLoaded ? (
          <Map markers={markers} onMapDblClick={handleMapDblClick} onMarkerRightClick={handleMarkerRightClick} />
        ) : (
          <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}><h2>Carregando Mapa...</h2></div>
        )}
      </div>
    </div>
  );
}

export default App;