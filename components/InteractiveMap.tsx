'use client';

import { useState } from 'react';
import { 
  MapPinIcon, 
  EyeIcon, 
  ShieldCheckIcon,
  WifiIcon,
  TruckIcon,
  HeartIcon,
  StarIcon,
  ClockIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';

interface Location {
  id: string;
  name: string;
  description: string;
  coordinates: { lat: number; lng: number };
  category: 'attraction' | 'restaurant' | 'accommodation' | 'service';
  accessibility: string[];
  facilities: string[];
  rating: number;
  price: string;
  hours: string;
  phone: string;
  hasAR: boolean;
  has360: boolean;
  routes: {
    wheelchair: string[];
    visual: string[];
    hearing: string[];
  };
}

interface InteractiveMapProps {
  locations: Location[];
  onLocationSelect: (location: Location) => void;
  userDisabilityType?: string;
}

export default function InteractiveMap({ locations, onLocationSelect, userDisabilityType }: InteractiveMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'ar' | '360'>('map');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [showAccessibility, setShowAccessibility] = useState(true);

  const categories = [
    { id: 'all', name: 'جميع الأماكن', icon: MapPinIcon, color: 'text-blue-600' },
    { id: 'attraction', name: 'المعالم', icon: StarIcon, color: 'text-purple-600' },
    { id: 'restaurant', name: 'المطاعم', icon: HeartIcon, color: 'text-red-600' },
    { id: 'accommodation', name: 'الفنادق', icon: TruckIcon, color: 'text-green-600' },
    { id: 'service', name: 'الخدمات', icon: WifiIcon, color: 'text-orange-600' }
  ];

  const filteredLocations = locations.filter(location => 
    filterCategory === 'all' || location.category === filterCategory
  );

  const getAccessibilityIcon = (feature: string) => {
    if (feature.includes('كراسي متحركة')) return TruckIcon;
    if (feature.includes('دليل صوتي')) return EyeIcon;
    if (feature.includes('لغة الإشارة')) return ShieldCheckIcon;
    return WifiIcon;
  };

  const getRecommendedRoute = (location: Location) => {
    if (!userDisabilityType) return location.routes.wheelchair;
    
    switch (userDisabilityType) {
      case 'wheelchair':
        return location.routes.wheelchair;
      case 'visual':
        return location.routes.visual;
      case 'hearing':
        return location.routes.hearing;
      default:
        return location.routes.wheelchair;
    }
  };

  return (
    <div className="card p-6">
      {/* Map Controls */}
      <div className="flex flex-wrap items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h3 className="text-xl font-bold text-gray-900">الخريطة التفاعلية</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                viewMode === 'map' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              خريطة
            </button>
            <button
              onClick={() => setViewMode('ar')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                viewMode === 'ar' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              AR
            </button>
            <button
              onClick={() => setViewMode('360')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 ${
                viewMode === '360' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              360°
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={showAccessibility}
              onChange={(e) => setShowAccessibility(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm text-gray-700">إظهار إمكانية الوصول</span>
          </label>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setFilterCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filterCategory === category.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <category.icon className="h-4 w-4" />
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Map Container */}
      <div className="relative">
        <div className="bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
          {/* Map Placeholder */}
          <div className="text-center">
            <MapPinIcon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-900 mb-2">
              {viewMode === 'map' ? 'الخريطة التفاعلية' : 
               viewMode === 'ar' ? 'عرض الواقع المعزز' : 
               'عرض 360 درجة'}
            </h4>
            <p className="text-gray-600 mb-4">
              {viewMode === 'map' ? 'انقر على المواقع لاستكشافها' :
               viewMode === 'ar' ? 'استخدم كاميرا هاتفك لرؤية المواقع' :
               'استكشف المواقع بتقنية 360 درجة'}
            </p>
            
            {/* Location Markers */}
            <div className="absolute inset-0">
              {filteredLocations.map((location, index) => (
                <button
                  key={location.id}
                  onClick={() => {
                    setSelectedLocation(location);
                    onLocationSelect(location);
                  }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${20 + (index * 15) % 60}%`,
                    top: `${30 + (index * 10) % 40}%`
                  }}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 ${
                    selectedLocation?.id === location.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-blue-600'
                  }`}>
                    <MapPinIcon className="h-5 w-5" />
                  </div>
                  {showAccessibility && location.accessibility.length > 0 && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <ShieldCheckIcon className="h-3 w-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Location Details */}
        {selectedLocation && (
          <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-xl p-6 animate-fade-in">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{selectedLocation.name}</h4>
                <p className="text-gray-600 mb-2">{selectedLocation.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <StarIcon className="h-4 w-4 text-yellow-400" />
                    <span>{selectedLocation.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{selectedLocation.hours}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <PhoneIcon className="h-4 w-4" />
                    <span>{selectedLocation.phone}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                {selectedLocation.hasAR && (
                  <button className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                    AR متاح
                  </button>
                )}
                {selectedLocation.has360 && (
                  <button className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
                    360° متاح
                  </button>
                )}
              </div>
            </div>

            {/* Accessibility Features */}
            {showAccessibility && selectedLocation.accessibility.length > 0 && (
              <div className="mb-4">
                <h5 className="font-semibold text-gray-900 mb-2">ميزات إمكانية الوصول:</h5>
                <div className="flex flex-wrap gap-2">
                  {selectedLocation.accessibility.map((feature, index) => {
                    const Icon = getAccessibilityIcon(feature);
                    return (
                      <span key={index} className="flex items-center space-x-1 px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                        <Icon className="h-4 w-4" />
                        <span>{feature}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommended Route */}
            <div className="mb-4">
              <h5 className="font-semibold text-gray-900 mb-2">المسار المقترح:</h5>
              <div className="flex flex-wrap gap-1">
                {getRecommendedRoute(selectedLocation).map((step, index) => (
                  <span key={index} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md">
                    {step}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button className="btn-primary px-4 py-2 text-sm">
                عرض التفاصيل
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm">
                الاتجاهات
              </button>
              {selectedLocation.hasAR && (
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 text-sm">
                  تجربة AR
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
