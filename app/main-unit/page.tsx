'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import Header from '@/components/Header';
import SmartDashboard from '@/components/SmartDashboard';
import WearableIntegration from '@/components/WearableIntegration';
import { 
  UserIcon, 
  HeartIcon, 
  StarIcon, 
  MapIcon,
  CalendarIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

export default function MainUnitPage() {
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

  const stats = [
    { label: 'الرحلات المكتملة', value: '12', icon: MapIcon, color: 'text-green-600' },
    { label: 'الأماكن المحفوظة', value: '8', icon: HeartIcon, color: 'text-red-600' },
    { label: 'تقييم رفيق السفر', value: '4.8', icon: StarIcon, color: 'text-yellow-600' },
    { label: 'الرحلات القادمة', value: '3', icon: CalendarIcon, color: 'text-blue-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <Header user={user} onLogout={handleLogout} />

      <main id="main-content" className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            لوحة تحكم الوحدة الرئيسية
          </h1>
          <p className="text-gray-600 text-xl">
            مركز إدارة السفر الشخصي
          </p>
        </div>

        {/* User Profile Card */}
        <div className="card p-8 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">
                {user?.name ? user.name.charAt(0) : 'T'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {user?.name || 'Traveler'}
              </h2>
              <p className="text-gray-600 text-lg mb-2">رقم الهوية الوطنية: {user?.nationalId}</p>
              {user?.disabilityType && (
                <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  <span className="w-2 h-2 bg-blue-500 rounded-full ml-2"></span>
                  إمكانية الوصول: {user.disabilityType}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Smart Dashboard */}
        <SmartDashboard user={user} />

        {/* Wearable Integration */}
        <div className="mt-8">
          <WearableIntegration 
            user={user}
            onEmergency={(data) => {
              console.log('Emergency triggered:', data);
              // Handle emergency - could send alerts, contact authorities, etc.
            }}
            onLocationUpdate={(location) => {
              console.log('Location updated:', location);
              // Update user location for safety and recommendations
            }}
          />
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-8 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">🚧</span>
            </div>
            <h3 className="text-xl font-bold text-blue-900">
              قريباً
            </h3>
          </div>
          <p className="text-blue-700 text-lg leading-relaxed">
            هذا القسم قيد التطوير. نحن نعمل بجد لنقدم لك أفضل تجربة إدارة سفر مع ميزات متقدمة مثل تخطيط الرحلات والمساعدة في الوقت الفعلي والتوصيات الشخصية.
          </p>
        </div>
      </main>
    </div>
  );
}
