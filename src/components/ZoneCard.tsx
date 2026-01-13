import React from 'react';
import { ZoneStats } from '../types/crime';
import { MapPin, AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react';

interface ZoneCardProps {
  zone: ZoneStats;
  onClick?: () => void;
}

const ZoneCard: React.FC<ZoneCardProps> = ({ zone, onClick }) => {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'safe': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'moderate': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'unsafe': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'safe': return <CheckCircle className="h-5 w-5" />;
      case 'moderate': return <AlertCircle className="h-5 w-5" />;
      case 'unsafe': return <AlertTriangle className="h-5 w-5" />;
      default: return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <div
      onClick={onClick}
      className={`p-6 rounded-lg border cursor-pointer transition-all hover:scale-105 ${getRiskColor(zone.riskLevel)}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{zone.name}</h3>
          <p className="text-sm opacity-80 capitalize">{zone.riskLevel} Zone</p>
        </div>
        {getRiskIcon(zone.riskLevel)}
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm opacity-80">Incidents (30 days)</span>
          <span className="font-semibold">{zone.crimeCount}</span>
        </div>
        <div className="flex items-center space-x-1 text-xs opacity-60">
          <MapPin className="h-3 w-3" />
          <span>{zone.latitude.toFixed(4)}, {zone.longitude.toFixed(4)}</span>
        </div>
      </div>
    </div>
  );
};

export default ZoneCard;