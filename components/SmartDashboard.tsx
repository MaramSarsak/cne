'use client';

import { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  TrendingUpIcon, 
  CalendarIcon, 
  MapIcon,
  HeartIcon,
  StarIcon,
  BellIcon,
  LightBulbIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

interface DashboardData {
  upcomingTrips: any[];
  recentActivity: any[];
  recommendations: any[];
  weather: any;
  alerts: any[];
  stats: {
    totalTrips: number;
    savedPlaces: number;
    buddyRating: number;
    upcomingTrips: number;
  };
}

interface SmartDashboardProps {
  user: any;
}

export default function SmartDashboard({ user }: SmartDashboardProps) {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading dashboard data
    setTimeout(() => {
      setDashboardData({
        upcomingTrips: [
          {
            id: 1,
            title: 'جولة البتراء',
            date: '2024-02-15',
            time: '09:00',
            status: 'confirmed',
            accessibility: ['كراسي متحركة', 'دليل صوتي']
          },
          {
            id: 2,
            title: 'البحر الميت',
            date: '2024-02-20',
            time: '14:00',
            status: 'pending',
            accessibility: ['مساعدة حركة', 'مترجم لغة الإشارة']
          }
        ],
        recentActivity: [
          {
            id: 1,
            type: 'booking',
            message: 'تم حجز جولة البتراء بنجاح',
            timestamp: '2024-02-10T10:30:00Z',
            icon: CalendarIcon
          },
          {
            id: 2,
            type: 'rating',
            message: 'قمت بتقييم رفيق السفر أحمد',
            timestamp: '2024-02-09T15:45:00Z',
            icon: StarIcon
          },
          {
            id: 3,
            type: 'favorite',
            message: 'أضفت مطعم الهاشمي للمفضلة',
            timestamp: '2024-02-08T12:20:00Z',
            icon: HeartIcon
          }
        ],
        recommendations: [
          {
            id: 1,
            title: 'وادي رم - مغامرة صحراوية',
            reason: 'بناءً على تفضيلاتك للجولات الخارجية',
            rating: 4.7,
            price: '45 دينار',
            accessibility: ['مركبات ميسرة', 'دعم ضعف البصر']
          },
          {
            id: 2,
            title: 'مطعم الهاشمي',
            reason: 'مطعم ميسر قريب من موقعك',
            rating: 4.5,
            price: '15 دينار',
            accessibility: ['كراسي متحركة', 'قوائم صوتية']
          }
        ],
        weather: {
          temperature: 22,
          condition: 'مشمس',
          humidity: 45,
          windSpeed: 12,
          recommendation: 'مثالي للجولات الخارجية'
        },
        alerts: [
          {
            id: 1,
            type: 'weather',
            title: 'تنبيه الطقس',
            message: 'الطقس مشمس اليوم - مثالي للجولات',
            priority: 'low',
            icon: '☀️'
          },
          {
            id: 2,
            type: 'accessibility',
            title: 'تحديث إمكانية الوصول',
            message: 'تم تحديث مسارات البتراء الميسرة',
            priority: 'medium',
            icon: '♿'
          }
        ],
        stats: {
          totalTrips: 12,
          savedPlaces: 8,
          buddyRating: 4.8,
          upcomingTrips: 3
        }
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!dashboardData) return null;

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(dashboardData.stats).map(([key, value], index) => (
          <div key={key} className="card p-6 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {key === 'totalTrips' ? 'إجمالي الرحلات' :
                   key === 'savedPlaces' ? 'الأماكن المحفوظة' :
                   key === 'buddyRating' ? 'تقييم رفيق السفر' :
                   'الرحلات القادمة'}
                </p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                {key === 'totalTrips' ? <MapIcon className="h-6 w-6 text-blue-600" /> :
                 key === 'savedPlaces' ? <HeartIcon className="h-6 w-6 text-red-600" /> :
                 key === 'buddyRating' ? <StarIcon className="h-6 w-6 text-yellow-600" /> :
                 <CalendarIcon className="h-6 w-6 text-green-600" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Weather & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weather Widget */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">الطقس الحالي</h3>
            <span className="text-3xl">☀️</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-gray-900">{dashboardData.weather.temperature}°C</p>
              <p className="text-gray-600">{dashboardData.weather.condition}</p>
              <p className="text-sm text-green-600 mt-2">{dashboardData.weather.recommendation}</p>
            </div>
            <div className="text-right text-sm text-gray-500">
              <p>الرطوبة: {dashboardData.weather.humidity}%</p>
              <p>الرياح: {dashboardData.weather.windSpeed} كم/س</p>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">التنبيهات</h3>
          <div className="space-y-3">
            {dashboardData.alerts.map((alert, index) => (
              <div key={alert.id} className={`flex items-start space-x-3 p-3 rounded-lg ${
                alert.priority === 'high' ? 'bg-red-50 border-l-4 border-red-500' :
                alert.priority === 'medium' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
                'bg-green-50 border-l-4 border-green-500'
              }`}>
                <span className="text-xl">{alert.icon}</span>
                <div>
                  <h4 className="font-medium text-gray-900">{alert.title}</h4>
                  <p className="text-sm text-gray-600">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upcoming Trips */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">الرحلات القادمة</h3>
          <button className="text-blue-600 hover:text-blue-800 font-medium">عرض الكل</button>
        </div>
        <div className="space-y-4">
          {dashboardData.upcomingTrips.map((trip, index) => (
            <div key={trip.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{trip.title}</h4>
                  <p className="text-sm text-gray-600">{trip.date} في {trip.time}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {trip.accessibility.map((feature, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-md">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  trip.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  trip.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {trip.status === 'confirmed' ? 'مؤكد' : 'في الانتظار'}
                </span>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  عرض التفاصيل
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smart Recommendations */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">التوصيات الذكية</h3>
          <LightBulbIcon className="h-6 w-6 text-yellow-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dashboardData.recommendations.map((rec, index) => (
            <div key={rec.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow duration-200 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{rec.title}</h4>
                <div className="flex items-center space-x-1">
                  <StarIcon className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">{rec.rating}</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{rec.reason}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {rec.accessibility.map((feature, idx) => (
                  <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-md">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-green-600">{rec.price}</span>
                <button className="btn-primary px-4 py-2 text-sm">
                  احجز الآن
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">النشاط الأخير</h3>
        <div className="space-y-4">
          {dashboardData.recentActivity.map((activity, index) => (
            <div key={activity.id} className="flex items-start space-x-4 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <activity.icon className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-gray-900">{activity.message}</p>
                <p className="text-sm text-gray-500">{new Date(activity.timestamp).toLocaleDateString('ar-SA')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
