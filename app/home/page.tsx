'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import Carousel from '@/components/Carousel';
import IconTile from '@/components/IconTile';
import { 
  HomeIcon, 
  CalendarDaysIcon, 
  QuestionMarkCircleIcon, 
  ChatBubbleLeftRightIcon, 
  MapPinIcon 
} from '@heroicons/react/24/outline';

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    const userData = getUser();
    setUser(userData);
    setIsLoading(false);

    // Generate smart recommendations based on user profile
    generateSmartRecommendations(userData);
    
    // Simulate weather data
    setWeather({
      temperature: 22,
      condition: 'مشمس',
      humidity: 45,
      windSpeed: 12
    });

    // Generate alerts based on user preferences
    generateAlerts(userData);
  }, [router]);

  const generateSmartRecommendations = (userData: any) => {
    const recommendations = [
      {
        id: 1,
        title: 'البتراء - جولة ميسرة',
        description: 'جولة مخصصة للكراسي المتحركة مع دليل صوتي',
        image: '/images/petra.jpg',
        accessibility: ['كراسي متحركة', 'دليل صوتي', 'مراحيض ميسرة'],
        rating: 4.8,
        duration: '4 ساعات',
        price: '25 دينار',
        reason: 'مطابق لاحتياجاتك المحددة'
      },
      {
        id: 2,
        title: 'البحر الميت - تجربة علاجية',
        description: 'تجربة فريدة مع كراسي متحركة خاصة للماء',
        image: '/images/dead-sea.jpg',
        accessibility: ['كراسي متحركة للماء', 'مساعدة حركة', 'مترجم لغة الإشارة'],
        rating: 4.9,
        duration: '6 ساعات',
        price: '35 دينار',
        reason: 'مثالي للطقس الحالي'
      },
      {
        id: 3,
        title: 'وادي رم - مغامرة صحراوية',
        description: 'جولة صحراوية مع مركبات ميسرة',
        image: '/images/wadi-rum.jpg',
        accessibility: ['مركبات ميسرة', 'دعم ضعف البصر', 'خرائط لمسية'],
        rating: 4.7,
        duration: '8 ساعات',
        price: '45 دينار',
        reason: 'بناءً على تقييماتك السابقة'
      }
    ];
    setRecommendations(recommendations);
  };

  const generateAlerts = (userData: any) => {
    const alerts = [
      {
        id: 1,
        type: 'weather',
        title: 'تنبيه الطقس',
        message: 'الطقس مشمس اليوم - مثالي للجولات الخارجية',
        icon: '☀️',
        priority: 'low'
      },
      {
        id: 2,
        type: 'accessibility',
        title: 'تحديث إمكانية الوصول',
        message: 'تم تحديث مسارات البتراء الميسرة',
        icon: '♿',
        priority: 'medium'
      },
      {
        id: 3,
        type: 'recommendation',
        title: 'توصية جديدة',
        message: 'جولة البحر الميت متاحة اليوم مع خصم 20%',
        icon: '💡',
        priority: 'high'
      }
    ];
    setAlerts(alerts);
  };

  const handleLogout = () => {
    logout();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const iconTiles = [
    {
      id: 'main-unit',
      title: 'الوحدة الرئيسية',
      description: 'الوصول إلى لوحة التحكم الرئيسية',
      icon: HomeIcon,
      href: '/main-unit',
      color: 'bg-blue-500'
    },
    {
      id: 'appointments',
      title: 'المواعيد',
      description: 'إدارة مواعيد السفر',
      icon: CalendarDaysIcon,
      href: '/appointments',
      color: 'bg-green-500'
    },
    {
      id: 'faq',
      title: 'الأسئلة الشائعة',
      description: 'الأسئلة المتكررة',
      icon: QuestionMarkCircleIcon,
      href: '/faq',
      color: 'bg-purple-500'
    },
    {
      id: 'chat',
      title: 'المساعد الذكي',
      description: 'مساعد ذكي لدعم السفر',
      icon: ChatBubbleLeftRightIcon,
      href: '/chat',
      color: 'bg-orange-500'
    },
    {
      id: 'guide',
      title: 'الأماكن المخصصة',
      description: 'دليل السفر الشخصي',
      icon: MapPinIcon,
      href: '/guide',
      color: 'bg-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <Header user={user} onLogout={handleLogout} />

      <main id="main-content" className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <section className="mb-12 animate-fade-in">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
              <span className="text-3xl">🏛️</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              مرحباً، {user?.name || 'مسافر'}!
            </h1>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              اكتشف عجائب الأردن الميسرة مع التوصيات الشخصية
            </p>
          </div>
        </section>

        {/* Carousel Section */}
        <section className="mb-8">
          <Carousel />
        </section>

        {/* Icon Grid Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              الوصول السريع
            </h2>
            <p className="text-gray-600 text-lg">
              اختر من الخدمات المتاحة لك
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {iconTiles.map((tile, index) => (
              <div key={tile.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <IconTile
                  title={tile.title}
                  description={tile.description}
                  icon={tile.icon}
                  href={tile.href}
                  color={tile.color}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Smart Alerts Section */}
        {alerts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              التنبيهات الذكية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {alerts.map((alert, index) => (
                <div key={alert.id} className={`card p-6 animate-fade-in ${
                  alert.priority === 'high' ? 'border-l-4 border-red-500' :
                  alert.priority === 'medium' ? 'border-l-4 border-yellow-500' :
                  'border-l-4 border-green-500'
                }`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{alert.icon}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{alert.title}</h3>
                      <p className="text-sm text-gray-600">{alert.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Weather Widget */}
        {weather && (
          <section className="mb-12">
            <div className="card p-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">الطقس الحالي</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-3xl">☀️</span>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{weather.temperature}°C</p>
                      <p className="text-gray-600">{weather.condition}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right text-sm text-gray-500">
                  <p>الرطوبة: {weather.humidity}%</p>
                  <p>الرياح: {weather.windSpeed} كم/س</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Smart Recommendations Section */}
        {recommendations.length > 0 && (
          <section className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                التوصيات الذكية
              </h2>
              <p className="text-gray-600 text-lg">
                رحلات مخصصة لك بناءً على تفضيلاتك
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, index) => (
                <div key={rec.id} className="card p-6 hover:shadow-xl transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative mb-4">
                    <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white">
                      <span className="text-4xl">🏛️</span>
                    </div>
                    <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      {rec.reason}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{rec.title}</h3>
                  <p className="text-gray-600 mb-4">{rec.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {rec.accessibility.map((feature: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md">
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm font-medium">{rec.rating}</span>
                    </div>
                    <div className="text-sm text-gray-500">{rec.duration}</div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-600">{rec.price}</span>
                    <button className="btn-primary px-4 py-2 text-sm">
                      احجز الآن
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Travel Buddy Section */}
        {user?.travelBuddy && (
          <section className="card p-8 animate-fade-in">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                رفيق السفر
              </h3>
              <p className="text-gray-600">
                شريكك المخصص في رحلتك
              </p>
            </div>
            <div className="flex items-center justify-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">
                  {user.travelBuddy.name.charAt(0)}
                </span>
              </div>
              <div className="text-center">
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{user.travelBuddy.name}</h4>
                <div className="flex items-center justify-center space-x-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-lg ${i < Math.floor(user.travelBuddy.rating) ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 mr-2">
                    {user.travelBuddy.rating}/5
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
