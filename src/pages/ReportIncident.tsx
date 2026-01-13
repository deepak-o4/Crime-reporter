import React, { useState, useEffect } from 'react';
import { MapPin, Clock, FileText, Camera, Send, Navigation } from 'lucide-react';
import { CrimeType } from '../types/crime';
import { getCurrentLocation } from '../utils/geoUtils';

const ReportIncident: React.FC = () => {
  const [formData, setFormData] = useState({
    type: '' as CrimeType | '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    latitude: 0,
    longitude: 0,
    locationMethod: 'manual' as 'gps' | 'manual'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImage(null);
      setImagePreview(null);
    }
  };

  const crimeTypes: CrimeType[] = ['Theft', 'Assault', 'Cybercrime', 'Accidents', 'Vandalism', 'Burglary'];

  const handleGetLocation = async () => {
    setLocationLoading(true);
    try {
      const position = await getCurrentLocation();
      setFormData(prev => ({
        ...prev,
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        locationMethod: 'gps'
      }));
    } catch (error) {
      console.error('Error getting location:', error);
      alert('Unable to get your current location. Please enter coordinates manually.');
    } finally {
      setLocationLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.description) {
      alert('Please fill in all required fields.');
      return;
    }
    if (formData.latitude === 0 && formData.longitude === 0) {
      alert('Please provide location information.');
      return;
    }
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    // In a real app, this would send to your backend/database
    const reportData = {
      ...formData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      image: image ? image.name : null
    };
    console.log('Crime report submitted:', reportData);
    if (image) {
      // For demonstration, log the file object
      console.log('Image file:', image);
    }
    setSubmitted(true);
    setIsSubmitting(false);
    setImage(null);
    setImagePreview(null);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="max-w-md mx-auto p-8 text-center">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Send className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Report Submitted Successfully</h2>
          <p className="text-gray-400 mb-6">
            Thank you for helping make our community safer. Your report has been recorded and will be reviewed by the appropriate authorities.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                type: '',
                description: '',
                date: new Date().toISOString().split('T')[0],
                time: new Date().toTimeString().slice(0, 5),
                latitude: 0,
                longitude: 0,
                locationMethod: 'manual'
              });
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Submit Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-8">
          <h1 className="text-2xl font-bold mb-6 flex items-center space-x-2">
            <FileText className="h-6 w-6 text-green-400" />
            <span>Report an Incident</span>
          </h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Crime Type */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Crime Type <span className="text-red-400">*</span>
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as CrimeType }))}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                required
              >
                <option value="">Select crime type</option>
                {crimeTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                placeholder="Please provide details about the incident..."
                required
              />
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <Clock className="inline h-4 w-4 mr-1" />
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium mb-2">
                <MapPin className="inline h-4 w-4 mr-1" />
                Location
              </label>
              
              <div className="mb-4">
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={locationLoading}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  <Navigation className="h-4 w-4" />
                  <span>
                    {locationLoading ? 'Getting location...' : 'Use Current Location'}
                  </span>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.latitude || ''}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      latitude: parseFloat(e.target.value) || 0,
                      locationMethod: 'manual'
                    }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="40.7128"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.longitude || ''}
                    onChange={(e) => setFormData(prev => ({ 
                      ...prev, 
                      longitude: parseFloat(e.target.value) || 0,
                      locationMethod: 'manual'
                    }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-green-600 focus:border-transparent"
                    placeholder="-74.0060"
                    required
                  />
                </div>
              </div>
              
              {formData.locationMethod === 'gps' && (
                <p className="text-sm text-green-400 mt-2 flex items-center space-x-1">
                  <Navigation className="h-3 w-3" />
                  <span>Location obtained via GPS</span>
                </p>
              )}
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium mb-2">
                <Camera className="inline h-4 w-4 mr-1" />
                Evidence (Optional)
              </label>
              <label
                htmlFor="image-upload"
                className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center cursor-pointer transition hover:border-green-500 focus-within:border-green-500 block"
                tabIndex={0}
                onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { document.getElementById('image-upload')?.click(); } }}
              >
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  tabIndex={-1}
                />
                {imagePreview ? (
                  <div className="flex flex-col items-center">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="mx-auto mb-2 max-h-40 rounded shadow"
                    />
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setImage(null); setImagePreview(null); }}
                      className="text-xs text-red-400 hover:underline mb-2"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <Camera className="h-12 w-12 mx-auto text-gray-500 mb-4" />
                    <p className="text-gray-400">Upload a photo as evidence (optional)</p>
                  </>
                )}
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
            >
              <Send className="h-5 w-5" />
              <span>
                {isSubmitting ? 'Submitting Report...' : 'Submit Report'}
              </span>
            </button>
          </form>
          
          <div className="mt-6 p-4 bg-gray-700/50 rounded-lg border border-gray-600">
            <p className="text-sm text-gray-300">
              <strong>Privacy Notice:</strong> Your report will be handled confidentially and used only for safety analysis and law enforcement purposes. Personal information is protected according to our privacy policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportIncident;