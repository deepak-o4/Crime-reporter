import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { HeatmapLayer } from 'react-leaflet-heatmap-layer-v3';
import { LatLngExpression } from 'leaflet';
import L from 'leaflet';
import { Plus, Filter, MapPin, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CrimeType } from '../types/crime';
import { mockCrimes, mockZoneStats } from '../utils/mockData';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView: React.FC = () => {
  const [selectedFilters, setSelectedFilters] = useState<CrimeType[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Center map on Lucknow, Uttar Pradesh, India
  const center: LatLngExpression = [26.8500, 80.9500];


  const crimeTypes: CrimeType[] = ['Theft', 'Assault', 'Cybercrime', 'Accidents', 'Vandalism', 'Burglary'];

  const filteredCrimes = useMemo(() => {
    if (selectedFilters.length === 0) return mockCrimes;
    return mockCrimes.filter(crime => selectedFilters.includes(crime.type));
  }, [selectedFilters]);

  // Heatmap points: [lat, lng, intensity]
  const heatmapPoints = useMemo(() => {
    return filteredCrimes.map(crime => {
      let intensity = 0.3;
      switch (crime.type) {
        case 'Theft': intensity = 0.4; break; // green
        case 'Vandalism': intensity = 0.6; break; // yellow
        case 'Assault': intensity = 1.0; break; // red
        case 'Burglary': intensity = 0.8; break; // orange
        case 'Cybercrime': intensity = 0.5; break; // blue
        case 'Accidents': intensity = 0.7; break; // purple
        default: intensity = 0.3;
      }
      return [crime.latitude, crime.longitude, intensity] as [number, number, number];
    });
  }, [filteredCrimes]);

  const toggleFilter = (crimeType: CrimeType) => {
    setSelectedFilters(prev => 
      prev.includes(crimeType)
        ? prev.filter(type => type !== crimeType)
        : [...prev, crimeType]
    );
  };

  const getZoneColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe': return '#10b981'; // green-500
      case 'moderate': return '#f59e0b'; // amber-500
      case 'unsafe': return '#ef4444'; // red-500
      default: return '#6b7280'; // gray-500
    }
  };

  const getCrimeIcon = (crimeType: CrimeType) => {
    const iconColor = crimeType === 'Assault' ? '#ef4444' : 
                     crimeType === 'Theft' ? '#f59e0b' : 
                     '#6366f1';
    
    return new L.Icon({
      iconUrl: `data:image/svg+xml;base64,${btoa(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${iconColor}" width="24" height="24">
          <circle cx="12" cy="12" r="8" fill="${iconColor}" stroke="white" stroke-width="2"/>
        </svg>
      `)}`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -10]
    });
  };

  return (
  <div className="min-h-screen bg-gray-900 text-white relative">
      {/* Filter Panel */}
      <div className={`absolute top-0.7 left-2 z-[1000] bg-gray-800 rounded-lg border border-gray-700 transition-all ${showFilters ? 'w-72' : 'w-auto'}`}>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 p-4 text-white hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Filter className="h-5 w-5" />
          <span>Filters</span>
          {selectedFilters.length > 0 && (
            <span className="bg-green-600 text-xs px-2 py-1 rounded-full">
              {selectedFilters.length}
            </span>
          )}
        </button>
        
        {showFilters && (
          <div className="p-4 border-t border-gray-700">
            <h3 className="font-semibold mb-3">Crime Types</h3>
            <div className="space-y-2">
              {crimeTypes.map(type => (
                <label key={type} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedFilters.includes(type)}
                    onChange={() => toggleFilter(type)}
                    className="rounded bg-gray-700 border-gray-600 text-green-600 focus:ring-green-600"
                  />
                  <span className="text-sm">{type}</span>
                </label>
              ))}
            </div>
            
            {selectedFilters.length > 0 && (
              <button
                onClick={() => setSelectedFilters([])}
                className="mt-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Report Button */}
      <Link
        to="/report"
        className="fixed bottom-6 right-6 z-[1000] bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg transition-colors"
      >
        <Plus className="h-6 w-6" />
      </Link>

      {/* Map */}
      <div className="w-full h-[calc(100vh-4rem)] pt-0 md:pt-0" style={{ paddingTop: '4rem' }}>
        <MapContainer
          center={center}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          className="z-10"
        >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="filter brightness-75 contrast-125"
        />
        {/* Heatmap Layer */}
        <HeatmapLayer
          fitBoundsOnLoad={false}
          fitBoundsOnUpdate={false}
          points={heatmapPoints}
          longitudeExtractor={(m: [number, number, number]) => m[1]}
          latitudeExtractor={(m: [number, number, number]) => m[0]}
          intensityExtractor={(m: [number, number, number]) => m[2]}
          max={1.0}
          radius={30}
          blur={25}
          gradient={{
            0.3: '#10b981', // green (safe)
            0.6: '#f59e0b', // yellow (moderate)
            1.0: '#ef4444', // red (unsafe)
          }}
        />
        
        {/* Zone circles with risk levels */}
        {mockZoneStats.map(zone => (
          <Circle
            key={zone.id}
            center={[zone.latitude, zone.longitude]}
            radius={2000}
            pathOptions={{
              fillColor: getZoneColor(zone.riskLevel),
              fillOpacity: 0.2,
              color: getZoneColor(zone.riskLevel),
              weight: 2,
              opacity: 0.8
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2">
                <h3 className="font-semibold text-lg text-gray-900">{zone.name}</h3>
                <p className="text-sm text-gray-600 mb-2 capitalize">Risk Level: {zone.riskLevel}</p>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-sm">Incidents (30 days):</span>
                    <span className="font-semibold">{zone.crimeCount}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    <MapPin className="inline h-3 w-3 mr-1" />
                    {zone.latitude.toFixed(4)}, {zone.longitude.toFixed(4)}
                  </div>
                </div>
              </div>
            </Popup>
          </Circle>
        ))}
        
        {/* Crime incident markers */}
        {filteredCrimes.map(crime => (
          <Marker
            key={crime.id}
            position={[crime.latitude, crime.longitude]}
            icon={getCrimeIcon(crime.type)}
          >
            <Popup className="custom-popup">
              <div className="p-2">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <h3 className="font-semibold text-gray-900">{crime.type}</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">{crime.description}</p>
                <div className="space-y-1 text-xs text-gray-500">
                  <div>{crime.date} at {crime.time}</div>
                  <div>
                    <MapPin className="inline h-3 w-3 mr-1" />
                    {crime.latitude.toFixed(4)}, {crime.longitude.toFixed(4)}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
        </MapContainer>
      </div>

      {/* Legend - now inside the map container */}
      <style>{`
        .map-legend-box {
          position: absolute;
          bottom: 4.5rem;
          left: 1rem;
          z-index: 500;
          background: #1f2937cc; /* bg-gray-800/80 */
          border-radius: 0.5rem;
          border: 1px solid #374151;
          padding: 1rem;
          box-shadow: 0 2px 8px 0 #0002;
          pointer-events: auto;
        }
        @media (max-width: 640px) {
          .map-legend-box { left: 0.5rem; bottom: 0.5rem; padding: 0.75rem; }
        }
      `}</style>
      <div className="map-legend-box select-none">
        <h4 className="font-semibold mb-2 text-sm">Risk Levels</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-xs">Safe</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-amber-500"></div>
            <span className="text-xs">Moderate</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-xs">Unsafe</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;