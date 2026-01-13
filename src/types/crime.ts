export interface CrimeReport {
  id: string;
  type: CrimeType;
  description: string;
  latitude: number;
  longitude: number;
  date: string;
  time: string;
  created_at?: string;
}

export type CrimeType = 'Theft' | 'Assault' | 'Cybercrime' | 'Accidents' | 'Vandalism' | 'Burglary';

export interface ZoneStats {
  id: string;
  name: string;
  crimeCount: number;
  riskLevel: 'safe' | 'moderate' | 'unsafe';
  latitude: number;
  longitude: number;
}