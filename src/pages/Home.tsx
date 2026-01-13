import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, Map, TrendingUp, Shield, HandCoins, UserX, Bug } from 'lucide-react';
import ZoneCard from '../components/ZoneCard';
import { mockZoneStats } from '../utils/mockData';
import { getCurrentLocation } from '../utils/geoUtils';

const Home: React.FC = () => {
  const handleUseLocation = async () => {
    try {
      const position = await getCurrentLocation();
      console.log('Current location:', position.coords.latitude, position.coords.longitude);
      // Navigate to map with current location
      window.location.href = `/map?lat=${position.coords.latitude}&lng=${position.coords.longitude}`;
    } catch (error) {
      console.error('Error getting location:', error);
      alert('Unable to get your current location. Please enable location services.');
    }
  };

  const topUnsafeZones = mockZoneStats
    .filter(zone => zone.riskLevel === 'unsafe' || zone.riskLevel === 'moderate')
    .sort((a, b) => b.crimeCount - a.crimeCount)
    .slice(0, 3);

  return (
  <div className="min-h-screen bg-gray-900 text-white font-sans" style={{ fontFamily: 'var(--font-primary), var(--font-secondary), sans-serif' }}>
      {/* Hero Section */}
  <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
    <div className="absolute inset-0 overflow-hidden">
      {/* Modern city night background for hero section */}
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk0opH7Ua17bk6ie8owSB2TFZ6JYb_LQEeGg&s"
        alt="City Night Skyline"
        className="w-full h-full object-cover opacity-40 animate-bg-pan"
        style={{ animation: 'bgPan 20s linear infinite alternate' }}
      />
      <div className="absolute inset-0 bg-black/70"></div>
    </div>
  <div className="relative container mx-auto px-4 py-28 animate-fade-in-slow">
  <div className="text-center animate-fade-in">
        <div className="flex justify-center mb-6 animate-bounce-slow">
          <Shield className="h-16 w-16 text-green-400 drop-shadow-lg" />
        </div>
        <h1
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent drop-shadow-2xl tracking-tight font-display animate-gradient-move animate-fade-in"
          style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif', letterSpacing: '0.02em' }}
        >
          Crime Reporter
        </h1>
        <p
          className="text-2xl md:text-3xl text-gray-200 mb-8 max-w-2xl mx-auto font-light font-secondary animate-fade-in animate-slide-up"
          style={{ fontFamily: 'var(--font-secondary), var(--font-primary), sans-serif' }}
        >
          Empowering you to stay safe and informed.<br />
          <span className="text-green-400 font-semibold animate-pulse">Report, Analyze, Prevent.</span><br />
          Explore crime trends, get safety tips, and access emergency contacts for Uttar Pradesh.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center max-w-2xl mx-auto">
          <Link
            to="/map"
            className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:scale-105 hover:shadow-xl font-primary"
            style={{ fontFamily: 'var(--font-primary), sans-serif' }}
          >
            <MapPin className="h-5 w-5 animate-bounce" />
            <span>Search by Location</span>
          </Link>
          <button
            onClick={handleUseLocation}
            className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:scale-105 hover:shadow-xl font-primary"
            style={{ fontFamily: 'var(--font-primary), sans-serif' }}
          >
            <Navigation className="h-5 w-5 animate-pulse" />
            <span>Use My Location</span>
          </button>
          <Link
            to="/map"
            className="flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:scale-105 hover:shadow-xl font-primary"
            style={{ fontFamily: 'var(--font-primary), sans-serif' }}
          >
            <Map className="h-5 w-5 animate-spin-slow" />
            <span>View Map</span>
          </Link>
        </div>
      </div>
    </div>
  </div>



      {/* Stats Section */}
  <div className="py-16 bg-gray-800/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 animate-fade-in">
            <div className="text-center">
              <div className="bg-green-400/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2 font-display" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Safety First</h3>
              <p className="text-gray-400">Real-time crime data and safety analytics</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-400/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Map className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2 font-display" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Interactive Maps</h3>
              <p className="text-gray-400">Visualize crime patterns and safe routes</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-400/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2 font-display" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Trend Analysis</h3>
              <p className="text-gray-400">Comprehensive crime statistics and insights</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Unsafe Zones */}
  <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-display animate-fade-in" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Areas Requiring Attention</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto animate-fade-in">
            {topUnsafeZones.map((zone) => (
              <ZoneCard
                key={zone.id}
                zone={zone}
                onClick={() => window.location.href = `/map?zone=${zone.id}`}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/dashboard"
              className="inline-flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:scale-105 hover:shadow-xl font-primary"
              style={{ fontFamily: 'var(--font-primary), sans-serif' }}
            >
              <TrendingUp className="h-5 w-5 animate-bounce" />
              <span>View Full Analytics</span>
            </Link>
          </div>
        </div>
      </div>
  {/* Crime Types Section */}
  <div className="py-16 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10 font-display animate-fade-in" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Common Crime Types</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-in">
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <HandCoins className="h-14 w-14 text-yellow-400 mb-4" />
          <h4 className="text-xl font-bold mb-2">Theft</h4>
          <p className="text-gray-400 text-center">Incidents involving stealing of property, pickpocketing, and burglary.</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <UserX className="h-14 w-14 text-red-500 mb-4" />
          <h4 className="text-xl font-bold mb-2">Assault</h4>
          <p className="text-gray-400 text-center">Physical attacks, fights, and other forms of violence.</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <Bug className="h-14 w-14 text-blue-400 mb-4" />
          <h4 className="text-xl font-bold mb-2">Cybercrime</h4>
          <p className="text-gray-400 text-center">Online fraud, identity theft, and digital scams.</p>
        </div>
      </div>
    </div>
  </div>

  {/* Precautions Section */}
  <div className="py-16 bg-gray-800/50">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10 font-display animate-fade-in" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Safety Precautions</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-in">
        <div className="bg-gray-900 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/lock-2.png" alt="Lock" className="mb-4" />
          <h4 className="text-lg font-bold mb-2">Secure Your Belongings</h4>
          <p className="text-gray-400 text-center">Always lock your doors and keep valuables out of sight, especially in public places.</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/whistle.png" alt="Whistle" className="mb-4" />
          <h4 className="text-lg font-bold mb-2">Stay Alert</h4>
          <p className="text-gray-400 text-center">Be aware of your surroundings and avoid isolated areas, especially at night.</p>
        </div>
        <div className="bg-gray-900 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/phone-disconnected.png" alt="Phone" className="mb-4" />
          <h4 className="text-lg font-bold mb-2">Emergency Contacts</h4>
          <p className="text-gray-400 text-center">Keep emergency numbers handy and inform family or friends of your whereabouts.</p>
        </div>
      </div>
    </div>
  </div>

  {/* Helpline Contacts Section */}
  <div className="py-16 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-10 font-display animate-fade-in" style={{ fontFamily: 'var(--font-display), var(--font-primary), sans-serif' }}>Helpline Contacts</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto animate-fade-in">
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/policeman-male.png" alt="Police" className="mb-4" />
          <h4 className="text-xl font-bold mb-2">Police</h4>
          <p className="text-gray-400 text-center mb-2">Dial <span className="font-bold text-green-400">100</span> for immediate police assistance.</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/ambulance.png" alt="Ambulance" className="mb-4" />
          <h4 className="text-xl font-bold mb-2">Ambulance</h4>
          <p className="text-gray-400 text-center mb-2">Dial <span className="font-bold text-green-400">102</span> for ambulance services.</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-6 flex flex-col items-center shadow-lg">
          <img src="https://img.icons8.com/color/96/000000/fire-truck.png" alt="Fire Brigade" className="mb-4" />
          <h4 className="text-xl font-bold mb-2">Fire Brigade</h4>
          <p className="text-gray-400 text-center mb-2">Dial <span className="font-bold text-green-400">101</span> for fire emergencies.</p>
        </div>
      </div>
      <div className="text-center mt-8 text-gray-400 text-sm">
        <span>All helplines are available 24/7 across Uttar Pradesh, India.</span>
      </div>
    </div>
  </div>

  {/* Footer */}
  <footer className="bg-gray-950/90 border-t border-gray-800 py-8 mt-12 animate-fade-in-slow">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-8">
        {/* About Crime Reporter */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">Crime Reporter</h2>
          <p className="text-gray-300 text-base">
            Crime Reporter is a public platform dedicated to reporting, analyzing, and visualizing crime data across Uttar Pradesh, India. Our mission is to empower citizens with real-time information, promote safety, and connect communities with essential resources.
          </p>
        </div>
        {/* Contact Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">Contact</h2>
          <ul className="text-gray-300 text-base space-y-1">
            <li><span className="mr-2">📍</span> Lucknow, Uttar Pradesh, India</li>
            <li><span className="mr-2">📧</span><a href="mailto:crime.reporter.up@gmail.com" className="underline hover:text-green-400">crime.reporter.up@gmail.com</a></li>
            <li><span className="mr-2">🌐</span> <a href="https://crimereporter.in" className="underline hover:text-green-400">crimereporter.in</a></li>
            <li><span className="mr-2">⏰</span> Last Updated: 25-Sep-2025</li>
          </ul>
        </div>
        {/* Legal & Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-white">Legal & Info</h2>
          <ul className="text-gray-300 text-base space-y-1">
            <li>All data is for informational purposes only.</li>
            <li>For emergencies, contact local authorities.</li>
            <li>Privacy Policy | Terms of Use</li>
          </ul>
        </div>
      </div>
      <hr className="border-gray-800 my-4" />
      <div className="flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm py-4">
        <div className="mb-2 md:mb-0">&copy; 2025 Crime Reporter. All Rights Reserved.</div>
        <div>Developed with <span className="text-red-400">&#10084;</span> by the AlgoVerse Team.</div>
      </div>
    </div>
  </footer>

  </div>
  );
};

export default Home;

// --- Custom Fonts and Animations ---
// Add these to your global CSS (e.g., index.css or tailwind.config.js)
// Example font imports (Google Fonts):
// @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Roboto:wght@300;700&family=Oswald:wght@700&display=swap');
//
// :root {
//   --font-primary: 'Montserrat', sans-serif;
//   --font-secondary: 'Roboto', sans-serif;
//   --font-display: 'Oswald', sans-serif;
// }
//
// .font-primary { font-family: var(--font-primary), sans-serif; }
// .font-secondary { font-family: var(--font-secondary), sans-serif; }
// .font-display { font-family: var(--font-display), sans-serif; }
//
// .animate-fade-in { animation: fadeIn 1s ease; }
// .animate-gradient-move { animation: gradientMove 3s linear infinite; }
// .animate-spin-slow { animation: spin 3s linear infinite; }
//
// @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
// @keyframes gradientMove { 0% { background-position: 0% 50%; } 100% { background-position: 100% 50%; } }
// @keyframes spin { 100% { transform: rotate(360deg); } }