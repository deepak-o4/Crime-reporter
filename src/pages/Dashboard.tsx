import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, Calendar, MapPin } from 'lucide-react';
import { mockCrimes } from '../utils/mockData';
import { CrimeType } from '../types/crime';

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  // Process data for charts
  const chartData = useMemo(() => {
    // Time series data
    const timeSeriesData = [];
    const now = new Date();
    const daysBack = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    
    for (let i = daysBack - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayIncidents = mockCrimes.filter(crime => crime.date === dateStr).length;
      timeSeriesData.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        incidents: dayIncidents + Math.floor(Math.random() * 5) // Add some variance
      });
    }

    // Crime type distribution
    const crimeTypeCounts: Record<CrimeType, number> = {
      'Theft': 0,
      'Assault': 0,
      'Cybercrime': 0,
      'Accidents': 0,
      'Vandalism': 0,
      'Burglary': 0
    };

    mockCrimes.forEach(crime => {
      crimeTypeCounts[crime.type]++;
    });

    const barChartData = Object.entries(crimeTypeCounts).map(([type, count]) => ({
      type,
      count: count + Math.floor(Math.random() * 10) // Add variance
    }));

    const pieChartData = barChartData.map(item => ({
      name: item.type,
      value: item.count
    }));

    return { timeSeriesData, barChartData, pieChartData };
  }, [timeRange]);

  const totalIncidents = chartData.pieChartData.reduce((sum, item) => sum + item.value, 0);
  const mostCommonCrime = chartData.pieChartData.reduce((prev, current) => 
    prev.value > current.value ? prev : current
  );

  const pieColors = ['#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316'];

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <h1 className="text-3xl font-bold mb-4 lg:mb-0">Crime Analytics Dashboard</h1>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as '7d' | '30d' | '90d')}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-600"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-green-600"
            >
              <option value="all">All Regions</option>
              <option value="downtown">Downtown</option>
              <option value="midtown">Midtown</option>
              <option value="uptown">Uptown</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Incidents</p>
                <p className="text-2xl font-bold">{totalIncidents}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-red-400 mr-1" />
              <span className="text-red-400">+12% from last period</span>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Most Common</p>
                <p className="text-2xl font-bold">{mostCommonCrime.name}</p>
              </div>
              <Calendar className="h-8 w-8 text-yellow-400" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <span className="text-gray-400">{mostCommonCrime.value} incidents</span>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Safety Score</p>
                <p className="text-2xl font-bold text-green-400">74%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400">+3% improvement</span>
            </div>
          </div>
          
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Response Time</p>
                <p className="text-2xl font-bold">8.5m</p>
              </div>
              <MapPin className="h-8 w-8 text-blue-400" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingDown className="h-4 w-4 text-green-400 mr-1" />
              <span className="text-green-400">-2.1m faster</span>
            </div>
          </div>
        </div>

        {/* Alert Box */}
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-400">High-Risk Alert</h3>
              <p className="text-sm text-red-300 mt-1">
                ⚠️ Theft incidents up by 20% in Downtown area this month. Increased patrols recommended.
              </p>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
          {/* Line Chart - Incidents Over Time */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Incidents Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData.timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="incidents" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  dot={{ fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Crime Types */}
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h2 className="text-xl font-semibold mb-4">Crime Categories Comparison</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData.barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="type" stroke="#9CA3AF" angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart - Crime Distribution */}
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mb-8">
          <h2 className="text-xl font-semibold mb-4">Crime Type Distribution</h2>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="lg:w-1/2">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData.pieChartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {chartData.pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="lg:w-1/2 lg:pl-8 mt-4 lg:mt-0">
              <div className="space-y-3">
                {chartData.pieChartData.map((item, index) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: pieColors[index % pieColors.length] }}
                      ></div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
                <h3 className="font-semibold mb-2">Key Insights</h3>
                <ul className="text-sm space-y-1 text-gray-300">
                  <li>• {mostCommonCrime.name} accounts for the highest number of incidents</li>
                  <li>• Property crimes (Theft, Burglary) represent 45% of all reports</li>
                  <li>• Violent crimes show a 8% decrease compared to last period</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;