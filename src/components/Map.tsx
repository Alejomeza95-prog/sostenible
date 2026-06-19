import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { locationsData } from '../data';
import { LocationType } from '../types';

// Fix leaflet default icons just in case
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const getTypeIcon = (type: LocationType, impact?: string) => {
  let emoji = '📍';
  let bgColor = 'bg-white';
  
  switch (type) {
    case 'paramo':
      emoji = '🌿';
      bgColor = 'bg-green-100';
      break;
    case 'nevado':
      emoji = '🏔️';
      bgColor = 'bg-blue-100';
      break;
    case 'reserva':
      emoji = '🌳';
      bgColor = 'bg-emerald-100';
      break;
    case 'selva':
      emoji = '🌴';
      bgColor = 'bg-green-800';
      break;
    case 'laguna':
      emoji = '🏞️';
      bgColor = 'bg-cyan-800 border-cyan-400';
      break;
    case 'exploracion':
      emoji = '🛢️';
      if (impact === 'low') bgColor = 'bg-green-400';
      else if (impact === 'medium') bgColor = 'bg-yellow-400';
      else if (impact === 'high') bgColor = 'bg-red-500';
      break;
    case 'maritima':
      emoji = '🚢';
      if (impact === 'low') bgColor = 'bg-green-400';
      else if (impact === 'medium') bgColor = 'bg-yellow-400';
      else if (impact === 'high') bgColor = 'bg-red-500';
      break;
  }

  const html = `
    <div class="flex items-center justify-center w-8 h-8 rounded-full shadow-lg ${bgColor} border-2 border-white text-lg">
      ${emoji}
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

function HeatmapLayer({ points }: { points: [number, number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (!points || points.length === 0) return;

    let heatLayer: any = null;

    const loadHeatmap = async () => {
      // Setup global L for leaflet.heat
      if (typeof window !== 'undefined') {
        (window as any).L = L;
      }
      // Dynamically import the plugin
      await import('leaflet.heat');
      
      // Now L.heatLayer should be available
      heatLayer = (L as any).heatLayer(points, {
        radius: 60,
        blur: 40,
        maxZoom: 8,
        max: 1.0, 
        minOpacity: 0.6,
        gradient: { 
          0.3: '#22c55e', 
          0.65: '#eab308', 
          1.0: '#ef4444'   
        }
      }).addTo(map);
    };

    loadHeatmap();
    
    return () => {
      if (heatLayer) {
        map.removeLayer(heatLayer);
      }
    };
  }, [map, points]);

  return null;
}

interface MapProps {
  filters: Record<LocationType, boolean>;
  showHeatmap: boolean;
}

export default function ColombiaMap({ filters, showHeatmap }: MapProps) {
  // Center of Colombia approximate coordinates
  const position: [number, number] = [4.5709, -74.2973];

  const filteredLocations = useMemo(() => {
    return locationsData.filter((loc) => filters[loc.type]);
  }, [filters]);

  const heatPoints: [number, number, number][] = useMemo(() => {
    if (!showHeatmap) return [];
    // Only use exploracion and maritima for the heatmap.
    return locationsData
      .filter(loc => loc.type === 'exploracion' || loc.type === 'maritima')
      .map(loc => {
        // High impact = 1.0 (Red), Medium = 0.6 (Yellow), Low = 0.3 (Green)
        const intensity = loc.impact === 'high' ? 1.0 : loc.impact === 'medium' ? 0.6 : 0.3;
        return [loc.coordinates[0], loc.coordinates[1], intensity] as [number, number, number];
      });
  }, [showHeatmap]);

  return (
    <MapContainer 
      center={position} 
      zoom={6} 
      className="w-full h-full rounded-2xl shadow-inner z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {showHeatmap && <HeatmapLayer points={heatPoints} />}
      
      {!showHeatmap && filteredLocations.map((loc) => (
        <Marker 
          key={loc.id} 
          position={loc.coordinates}
          icon={getTypeIcon(loc.type, loc.impact)}
        >
          <Popup className="custom-popup">
            <div className="p-1">
              <h3 className="font-bold text-slate-100 text-base mb-1">{loc.name}</h3>
              <p className="text-sm text-slate-300 mb-2 leading-relaxed">{loc.description}</p>
              
              {(loc.type === 'exploracion' || loc.type === 'maritima') && (
                <div className="mt-3 inline-block px-2 py-1 rounded bg-slate-800/80 text-[10px] font-mono tracking-wide border border-slate-700">
                  <span className="text-slate-400">IMPACTO: </span>
                  <span className={
                    loc.impact === 'low' ? 'text-green-400 font-bold' :
                    loc.impact === 'medium' ? 'text-yellow-400 font-bold' :
                    'text-red-400 font-bold'
                  }>
                    {loc.impact === 'low' ? 'BAJO' : loc.impact === 'medium' ? 'MEDIO' : 'ALTO'}
                  </span>
                </div>
              )}
            </div>
          </Popup>
          <Tooltip>{loc.name}</Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
