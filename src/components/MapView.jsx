import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom purple marker
const customIcon = new L.DivIcon({
  html: `<div style="
    width: 32px; height: 32px; 
    background: linear-gradient(135deg, #6C63FF, #4D9EFF); 
    border-radius: 50% 50% 50% 0; 
    transform: rotate(-45deg);
    border: 3px solid white;
    box-shadow: 0 4px 15px rgba(123,97,255,0.5);
  "></div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  className: '',
});

export default function MapView({ lat = 12.9716, lng = 77.5946, title = 'Property Location' }) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={13}
      style={{ height: '240px', width: '100%', borderRadius: '0.75rem' }}
      className="z-0"
    >
      <TileLayer
        attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]} icon={customIcon}>
        <Popup>
          <div style={{ color: '#000', fontWeight: 600 }}>{title}</div>
          <div style={{ color: '#666', fontSize: '12px' }}>{lat.toFixed(4)}, {lng.toFixed(4)}</div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
