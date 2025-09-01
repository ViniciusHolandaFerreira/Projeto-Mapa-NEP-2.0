import React, { useState } from 'react';
import './style.css';

const InfoPanel = ({ addMarker }) => {
  const [formData, setFormData] = useState({ lat: '', lng: '', name: '', type: 'padrao', desc: '' });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addMarker({ ...formData, lat: parseFloat(formData.lat), lng: parseFloat(formData.lng), time: new Date() });
    setFormData({ lat: '', lng: '', name: '', type: 'padrao', desc: '' });
  };

  return (
    <div id="infos">
      <div id="logo"><img src="https://cdn-icons-png.flaticon.com/512/2702/2702604.png" alt="marcador google maps" /></div>
      <form onSubmit={handleSubmit}>
        <div><label htmlFor="lat">Latitude:</label><input type="number" step="any" id="lat" placeholder="-3.71839" value={formData.lat} onChange={handleChange} required /></div>
        <div><label htmlFor="lng">Longitude:</label><input type="number" step="any" id="lng" placeholder="-38.5434" value={formData.lng} onChange={handleChange} required /></div>
        <div><label htmlFor="name">Nome:</label><input type="text" id="name" placeholder="Ponto de interesse" value={formData.name} onChange={handleChange} required /></div>
        <div><label htmlFor="type">Tipo:</label><select id="type" value={formData.type} onChange={handleChange}><option value="padrao">📍 padrão</option><option value="ensino">🔵 ensino</option><option value="turismo">🟢 turismo</option><option value="outros">🟡 outros</option></select></div>
        <div><label htmlFor="desc">Descrição:</label><textarea id="desc" placeholder="Descrição do ponto" rows="4" value={formData.desc} onChange={handleChange}></textarea></div>
        <button id="btn" type="submit">Adicionar Ponto</button>
      </form>
    </div>
  );
};

export default InfoPanel;