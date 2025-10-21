'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import InteractiveMap from '@/components/InteractiveMap';
import ARPreview from '@/components/ARPreview';
import { 
  MapPinIcon,
  HeartIcon,
  StarIcon,
  ClockIcon,
  WifiIcon,
  TruckIcon,
  ShieldCheckIcon,
  EyeIcon,
  SpeakerWaveIcon
} from '@heroicons/react/24/outline';

interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  distance: string;
  accessibility: string[];
  facilities: string[];
  coordinates: { lat: number; lng: number };
  category: 'attraction' | 'restaurant' | 'accommodation' | 'service';
}

export default function GuidePage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showARPreview, setShowARPreview] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userData = getUser();
    setUser(userData);
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    logout();
  };

  const toggleFavorite = (locationId: string) => {
    setFavorites(prev => 
      prev.includes(locationId) 
        ? prev.filter(id => id !== locationId)
        : [...prev, locationId]
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const locations: Location[] = [
    {
      id: '1',
      name: 'Petra Archaeological Park',
      description: 'The ancient Nabatean city carved into red sandstone cliffs, featuring accessible pathways and audio guides.',
      image: '/images/petra.jpg',
      rating: 4.9,
      distance: '2.5 km',
      accessibility: ['Wheelchair accessible', 'Audio guide', 'Tactile maps', 'Sign language tours'],
      facilities: ['Parking', 'Restrooms', 'Gift shop', 'Cafe'],
      coordinates: { lat: 30.3285, lng: 35.4444 },
      category: 'attraction'
    },
    {
      id: '2',
      name: 'Dead Sea Beach Access',
      description: 'Accessible beach area with special wheelchairs for water entry and therapeutic mud treatments.',
      image: '/images/dead-sea.jpg',
      rating: 4.7,
      distance: '45 km',
      accessibility: ['Water wheelchairs', 'Ramp access', 'Lifeguard assistance'],
      facilities: ['Changing rooms', 'Showers', 'First aid', 'Parking'],
      coordinates: { lat: 31.5, lng: 35.5 },
      category: 'attraction'
    },
    {
      id: '3',
      name: 'Amman Citadel',
      description: 'Historic hilltop site with panoramic city views, featuring accessible ramps and guided tours.',
      image: '/images/amman-citadel.jpg',
      rating: 4.6,
      distance: '0.8 km',
      accessibility: ['Wheelchair ramps', 'Audio guide', 'Visual impairment support'],
      facilities: ['Museum', 'Gift shop', 'Parking', 'Restrooms'],
      coordinates: { lat: 31.9539, lng: 35.9342 },
      category: 'attraction'
    },
    {
      id: '4',
      name: 'Hashem Restaurant',
      description: 'Traditional Jordanian restaurant with accessible seating and staff trained in disability awareness.',
      image: '/images/restaurant.jpg',
      rating: 4.5,
      distance: '1.2 km',
      accessibility: ['Wheelchair accessible', 'Large print menus', 'Staff assistance'],
      facilities: ['Parking', 'Restrooms', 'WiFi', 'Takeout'],
      coordinates: { lat: 31.9539, lng: 35.9342 },
      category: 'restaurant'
    },
    {
      id: '5',
      name: 'First Aid Station - Petra',
      description: 'Medical assistance station with trained staff and accessible equipment for emergency situations.',
      image: '/images/first-aid.jpg',
      rating: 4.8,
      distance: '0.3 km',
      accessibility: ['Wheelchair accessible', 'Emergency equipment', 'Trained staff'],
      facilities: ['Medical supplies', 'Emergency transport', 'Communication devices'],
      coordinates: { lat: 30.3285, lng: 35.4444 },
      category: 'service'
    }
  ];

  const categories = [
    { id: 'all', name: 'جميع الأماكن', icon: MapPinIcon },
    { id: 'attraction', name: 'المعالم', icon: StarIcon },
    { id: 'restaurant', name: 'المطاعم', icon: HeartIcon },
    { id: 'accommodation', name: 'الفنادق', icon: TruckIcon },
    { id: 'service', name: 'الخدمات', icon: WifiIcon }
  ];

  const filteredLocations = locations.filter(location => {
    const matchesCategory = selectedCategory === 'all' || location.category === selectedCategory;
    const matchesSearch = location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getAccessibilityIcon = (feature: string) => {
    if (feature.toLowerCase().includes('wheelchair')) return ShieldCheckIcon;
    if (feature.toLowerCase().includes('audio') || feature.toLowerCase().includes('sound')) return SpeakerWaveIcon;
    if (feature.toLowerCase().includes('visual') || feature.toLowerCase().includes('sight')) return EyeIcon;
    return MapPinIcon;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      
      <main id="main-content" className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            الأماكن المخصصة - دليلك
          </h1>
          <p className="text-gray-600">
            اكتشف المواقع والمرافق والخدمات الميسرة في جميع أنحاء الأردن
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="البحث في الأماكن..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Map */}
        <div className="mb-8">
          <InteractiveMap 
            locations={locations}
            onLocationSelect={(location) => {
              setSelectedLocation(location);
              setShowARPreview(true);
            }}
            userDisabilityType={user?.disabilityType}
          />
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLocations.map((location) => (
             <div key={location.id} className="bg-white rounded-lg shadow-md overflow-hidden">
               <div 
                 className="h-48 relative flex items-center justify-center text-white"
                 style={{
                   background: location.category === 'attraction' ? 'linear-gradient(135deg, #3B82F6, #8B5CF6)' :
                              location.category === 'restaurant' ? 'linear-gradient(135deg, #10B981, #059669)' :
                              location.category === 'service' ? 'linear-gradient(135deg, #EF4444, #F87171)' :
                              'linear-gradient(135deg, #6B7280, #9CA3AF)'
                 }}
               >
                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                 <div className="absolute top-4 right-4">
                   <button
                     onClick={() => toggleFavorite(location.id)}
                     className={`p-2 rounded-full transition-colors duration-200 ${
                       favorites.includes(location.id)
                         ? 'bg-red-500 text-white'
                         : 'bg-white/80 text-gray-600 hover:bg-white'
                     }`}
                     aria-label={favorites.includes(location.id) ? 'Remove from favorites' : 'Add to favorites'}
                   >
                     <HeartIcon className={`h-5 w-5 ${favorites.includes(location.id) ? 'fill-current' : ''}`} />
                   </button>
                 </div>
                 <div className="absolute bottom-4 left-4 text-white">
                   <div className="flex items-center space-x-1">
                     <StarIcon className="h-4 w-4 fill-current" />
                     <span className="text-sm font-medium">{location.rating}</span>
                   </div>
                 </div>
                 <div className="text-center z-10">
                   <h3 className="text-xl font-bold mb-2">{location.name}</h3>
                   <p className="text-sm opacity-90">{location.category}</p>
                 </div>
               </div>
              
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4">{location.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{location.distance}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>Open now</span>
                  </div>
                </div>

                 {/* Accessibility Features */}
                 <div className="mb-4">
                   <h4 className="text-sm font-medium text-gray-700 mb-2">ميزات إمكانية الوصول:</h4>
                  <div className="flex flex-wrap gap-1">
                    {location.accessibility.slice(0, 3).map((feature, index) => {
                      const Icon = getAccessibilityIcon(feature);
                      return (
                        <span key={index} className="flex items-center space-x-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">
                          <Icon className="h-3 w-3" />
                          <span>{feature}</span>
                        </span>
                      );
                    })}
                    {location.accessibility.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                        +{location.accessibility.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                 {/* Facilities */}
                 <div className="mb-4">
                   <h4 className="text-sm font-medium text-gray-700 mb-2">المرافق:</h4>
                  <div className="flex flex-wrap gap-1">
                    {location.facilities.map((facility, index) => (
                      <span key={index} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-md">
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                 {/* Action Buttons */}
                 <div className="flex space-x-2">
                   <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200">
                     عرض التفاصيل
                   </button>
                   <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200">
                     الاتجاهات
                   </button>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            🚧 قريباً
          </h3>
          <p className="text-blue-700">
            ميزات متقدمة تشمل تتبع الموقع في الوقت الفعلي والتوصيات الشخصية بناءً على احتياجات إمكانية الوصول والتكامل مع تطبيقات الملاحة قيد التطوير.
          </p>
        </div>

        {/* AR Preview Modal */}
        {showARPreview && selectedLocation && (
          <ARPreview 
            location={selectedLocation}
            onClose={() => {
              setShowARPreview(false);
              setSelectedLocation(null);
            }}
          />
        )}
      </main>
    </div>
  );
}
