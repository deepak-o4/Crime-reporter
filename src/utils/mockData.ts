import { CrimeReport, ZoneStats } from '../types/crime';

// Mock crime data for demonstration
export const mockCrimes: CrimeReport[] = [
  // Major cities and regions in Uttar Pradesh, India
  { id: '1', type: 'Theft', description: 'Bike stolen at Hazratganj', latitude: 26.8500, longitude: 80.9500, date: '2025-01-10', time: '14:30', created_at: '2025-01-10T14:30:00Z' },
  { id: '2', type: 'Assault', description: 'Fight in Gomti Nagar', latitude: 26.8850, longitude: 81.0000, date: '2025-01-09', time: '22:15', created_at: '2025-01-09T22:15:00Z' },
  { id: '3', type: 'Vandalism', description: 'Graffiti in Alambagh', latitude: 26.8000, longitude: 80.9000, date: '2025-01-08', time: '03:45', created_at: '2025-01-08T03:45:00Z' },
  { id: '4', type: 'Burglary', description: 'Break-in at Indira Nagar', latitude: 26.8800, longitude: 81.0200, date: '2025-01-07', time: '01:20', created_at: '2025-01-07T01:20:00Z' },
  { id: '5', type: 'Cybercrime', description: 'Online fraud in Kanpur', latitude: 26.4499, longitude: 80.3319, date: '2025-01-06', time: '16:00', created_at: '2025-01-06T16:00:00Z' },
  { id: '6', type: 'Theft', description: 'Pickpocketing at Varanasi Cantt', latitude: 25.3200, longitude: 82.9900, date: '2025-01-11', time: '12:00', created_at: '2025-01-11T12:00:00Z' },
  { id: '7', type: 'Assault', description: 'Assault near Taj Mahal', latitude: 27.1751, longitude: 78.0421, date: '2025-01-12', time: '21:00', created_at: '2025-01-12T21:00:00Z' },
  { id: '8', type: 'Vandalism', description: 'Broken windows in Prayagraj', latitude: 25.4358, longitude: 81.8463, date: '2025-01-13', time: '04:00', created_at: '2025-01-13T04:00:00Z' },
  { id: '9', type: 'Burglary', description: 'Attempted break-in in Bareilly', latitude: 28.3670, longitude: 79.4304, date: '2025-01-14', time: '02:00', created_at: '2025-01-14T02:00:00Z' },
  { id: '10', type: 'Cybercrime', description: 'Phishing scam in Ghaziabad', latitude: 28.6692, longitude: 77.4538, date: '2025-01-15', time: '17:00', created_at: '2025-01-15T17:00:00Z' },
  { id: '11', type: 'Theft', description: 'Wallet stolen in Meerut', latitude: 28.9845, longitude: 77.7064, date: '2025-01-16', time: '13:00', created_at: '2025-01-16T13:00:00Z' },
  { id: '12', type: 'Assault', description: 'Bar fight in Moradabad', latitude: 28.8386, longitude: 78.7733, date: '2025-01-17', time: '23:00', created_at: '2025-01-17T23:00:00Z' },
  { id: '13', type: 'Vandalism', description: 'Spray paint on car in Aligarh', latitude: 27.8974, longitude: 78.0880, date: '2025-01-18', time: '05:00', created_at: '2025-01-18T05:00:00Z' },
  { id: '14', type: 'Burglary', description: 'Garage break-in in Jhansi', latitude: 25.4484, longitude: 78.5685, date: '2025-01-19', time: '03:00', created_at: '2025-01-19T03:00:00Z' },
  { id: '15', type: 'Cybercrime', description: 'Identity theft in Gorakhpur', latitude: 26.7606, longitude: 83.3732, date: '2025-01-20', time: '18:00', created_at: '2025-01-20T18:00:00Z' },
  // Clustered points for heatmap in Lucknow
  { id: '16', type: 'Theft', description: 'Bag snatched in Lucknow', latitude: 26.8500, longitude: 80.9505, date: '2025-01-21', time: '15:00', created_at: '2025-01-21T15:00:00Z' },
  { id: '17', type: 'Theft', description: 'Phone stolen in Lucknow', latitude: 26.8502, longitude: 80.9507, date: '2025-01-22', time: '16:00', created_at: '2025-01-22T16:00:00Z' },
  { id: '18', type: 'Theft', description: 'Purse snatched in Lucknow', latitude: 26.8501, longitude: 80.9506, date: '2025-01-23', time: '17:00', created_at: '2025-01-23T17:00:00Z' },
  { id: '19', type: 'Assault', description: 'Street fight in Kanpur', latitude: 26.4499, longitude: 80.3325, date: '2025-01-24', time: '20:00', created_at: '2025-01-24T20:00:00Z' },
  { id: '20', type: 'Assault', description: 'Mugging in Varanasi', latitude: 25.3205, longitude: 82.9905, date: '2025-01-25', time: '21:30', created_at: '2025-01-25T21:30:00Z' },
  { id: '21', type: 'Assault', description: 'Attack in Prayagraj', latitude: 25.4360, longitude: 81.8468, date: '2025-01-26', time: '22:00', created_at: '2025-01-26T22:00:00Z' },
  { id: '22', type: 'Vandalism', description: 'Car scratched in Lucknow', latitude: 26.8510, longitude: 80.9510, date: '2025-01-27', time: '06:00', created_at: '2025-01-27T06:00:00Z' },
  { id: '23', type: 'Vandalism', description: 'Window broken in Lucknow', latitude: 26.8512, longitude: 80.9512, date: '2025-01-28', time: '07:00', created_at: '2025-01-28T07:00:00Z' },
  { id: '24', type: 'Vandalism', description: 'Graffiti in Lucknow', latitude: 26.8511, longitude: 80.9511, date: '2025-01-29', time: '08:00', created_at: '2025-01-29T08:00:00Z' },
  { id: '25', type: 'Burglary', description: 'Home break-in in Lucknow', latitude: 26.8520, longitude: 80.9520, date: '2025-01-30', time: '02:30', created_at: '2025-01-30T02:30:00Z' },
  { id: '26', type: 'Burglary', description: 'Store break-in in Lucknow', latitude: 26.8522, longitude: 80.9522, date: '2025-01-31', time: '03:30', created_at: '2025-01-31T03:30:00Z' },
  { id: '27', type: 'Burglary', description: 'Attempted burglary in Lucknow', latitude: 26.8521, longitude: 80.9521, date: '2025-02-01', time: '04:30', created_at: '2025-02-01T04:30:00Z' },
  { id: '28', type: 'Cybercrime', description: 'Hacking attempt in Lucknow', latitude: 26.8530, longitude: 80.9530, date: '2025-02-02', time: '19:00', created_at: '2025-02-02T19:00:00Z' },
  { id: '29', type: 'Cybercrime', description: 'Online scam in Lucknow', latitude: 26.8532, longitude: 80.9532, date: '2025-02-03', time: '20:00', created_at: '2025-02-03T20:00:00Z' },
  { id: '30', type: 'Cybercrime', description: 'Phishing in Lucknow', latitude: 26.8531, longitude: 80.9531, date: '2025-02-04', time: '21:00', created_at: '2025-02-04T21:00:00Z' }
  // Agra region crimes
  ,{ id: '31', type: 'Theft', description: 'Jewelry stolen in Sadar Bazaar, Agra', latitude: 27.1767, longitude: 78.0081, date: '2025-02-05', time: '13:45', created_at: '2025-02-05T13:45:00Z' }
  ,{ id: '32', type: 'Assault', description: 'Street fight near Agra Fort', latitude: 27.1795, longitude: 78.0211, date: '2025-02-06', time: '22:10', created_at: '2025-02-06T22:10:00Z' }
  ,{ id: '33', type: 'Vandalism', description: 'Graffiti on walls in Tajganj, Agra', latitude: 27.1500, longitude: 78.0390, date: '2025-02-07', time: '03:30', created_at: '2025-02-07T03:30:00Z' }
  ,{ id: '34', type: 'Burglary', description: 'Break-in at Dayalbagh, Agra', latitude: 27.2200, longitude: 78.0100, date: '2025-02-08', time: '02:00', created_at: '2025-02-08T02:00:00Z' }
  ,{ id: '35', type: 'Cybercrime', description: 'Online scam in Agra', latitude: 27.1800, longitude: 78.0200, date: '2025-02-09', time: '18:30', created_at: '2025-02-09T18:30:00Z' }
];

export const mockZoneStats: ZoneStats[] = [
  {
    id: 'zone1',
    name: 'Lucknow Central',
    crimeCount: 15,
    riskLevel: 'unsafe',
    latitude: 26.8500,
    longitude: 80.9500
  },
  {
    id: 'zone2',
    name: 'Kanpur Nagar',
    crimeCount: 8,
    riskLevel: 'moderate',
    latitude: 26.4499,
    longitude: 80.3319
  },
  {
    id: 'zone3',
    name: 'Varanasi City',
    crimeCount: 3,
    riskLevel: 'safe',
    latitude: 25.3200,
    longitude: 82.9900
  }
  ,{
    id: 'zone4',
    name: 'Agra City',
    crimeCount: 5,
    riskLevel: 'moderate',
    latitude: 27.1767,
    longitude: 78.0081
  }
];