'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import { 
  CalendarIcon, 
  ClockIcon, 
  MapPinIcon,
  UserGroupIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

export default function AppointmentsPage() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Mock appointment data
  const appointments = [
    {
      id: 1,
      title: 'جولة البتراء الأثرية',
      date: '2024-02-15',
      time: '09:00 صباحاً',
      location: 'البتراء، الأردن',
      guide: 'أحمد الراشد',
      status: 'confirmed',
      accessibility: ['ميسر للكراسي المتحركة', 'دليل صوتي متاح']
    },
    {
      id: 2,
      title: 'تجربة البحر الميت',
      date: '2024-02-20',
      time: '02:00 مساءً',
      location: 'البحر الميت، الأردن',
      guide: 'سارة جونسون',
      status: 'pending',
      accessibility: ['مساعدة الحركة', 'مترجم لغة الإشارة']
    },
    {
      id: 3,
      title: 'جولة مدينة عمان',
      date: '2024-02-25',
      time: '10:00 صباحاً',
      location: 'عمان، الأردن',
      guide: 'محمد الزهرة',
      status: 'completed',
      accessibility: ['دعم ضعف البصر', 'خرائط لمسية']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'مؤكد';
      case 'pending':
        return 'في الانتظار';
      case 'completed':
        return 'مكتمل';
      default:
        return 'غير معروف';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <Header user={user} onLogout={handleLogout} />

      <main id="main-content" className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <span className="text-2xl">📅</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            مواعيد السفر
          </h1>
          <p className="text-gray-600 text-xl">
            إدارة الجولات والأنشطة المجدولة
          </p>
        </div>

        {/* Add New Appointment Button */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <button className="btn-primary flex items-center space-x-3 px-6 py-3 text-lg font-semibold">
            <PlusIcon className="h-6 w-6" />
            <span>حجز موعد جديد</span>
          </button>
        </div>

        {/* Appointments List */}
        <div className="space-y-8">
          {appointments.map((appointment, index) => (
            <div key={appointment.id} className="card p-8 animate-fade-in" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {appointment.title}
                  </h3>
                  <div className="flex flex-wrap items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{appointment.location}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 md:mt-0">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                    {getStatusText(appointment.status)}
                  </span>
                </div>
              </div>

              {/* Guide Information */}
              <div className="flex items-center space-x-2 mb-4">
                <UserGroupIcon className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-600">
                  المرشد: <span className="font-medium">{appointment.guide}</span>
                </span>
              </div>

              {/* Accessibility Features */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">ميزات إمكانية الوصول:</h4>
                <div className="flex flex-wrap gap-2">
                  {appointment.accessibility.map((feature, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
                  عرض التفاصيل
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200">
                  إعادة الجدولة
                </button>
                {appointment.status === 'pending' && (
                  <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200">
                    إلغاء
                  </button>
                )}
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
            ميزات إدارة المواعيد المتقدمة قيد التطوير، بما في ذلك الحجز في الوقت الفعلي وتكامل التقويم والتذكيرات التلقائية.
          </p>
        </div>
      </main>
    </div>
  );
}
