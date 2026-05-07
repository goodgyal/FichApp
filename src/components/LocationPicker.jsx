import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function RecenterMap( {position} ) {
  const map = useMap()
  useEffect(() => {
    if (position) {
      map.setView(position, map.getZoom())
    }
  }, [position, map])
  return null
}

export default function LocationPicker({ selectedLocation, onLocationSelect }) {
  const [position, setPosition] = useState(null);

  function MapEvents() {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition(e.latlng); 
        onLocationSelect(lat, lng); 
      },
    });
    return position === null ? null : <Marker position={position} />;
  }

  return (
    <MapContainer 
      center={[40.4167, -3.7037]}
      zoom={13} 
      style={{ height: '200px', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <MapEvents />
      <RecenterMap position={selectedLocation}/>

      {selectedLocation && <Marker position={selectedLocation}/>}
    </MapContainer>
  );
}
