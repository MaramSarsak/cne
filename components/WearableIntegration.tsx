'use client';

import { useState, useEffect } from 'react';
import { 
  DevicePhoneMobileIcon,
  HeartIcon,
  MapPinIcon,
  BellIcon,
  ShieldCheckIcon,
  WifiIcon,
  BoltIcon,
  Bars3Icon
} from '@heroicons/react/24/outline';

interface WearableData {
  heartRate: number;
  location: { lat: number; lng: number };
  battery: number;
  signal: number;
  steps: number;
  emergency: boolean;
  fallDetection: boolean;
  panicButton: boolean;
}

interface WearableIntegrationProps {
  user: any;
  onEmergency: (data: WearableData) => void;
  onLocationUpdate: (location: { lat: number; lng: number }) => void;
}

export default function WearableIntegration({ user, onEmergency, onLocationUpdate }: WearableIntegrationProps) {
  const [wearableData, setWearableData] = useState<WearableData | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [devices, setDevices] = useState<string[]>([]);

  useEffect(() => {
    // Simulate wearable device connection
    const connectDevices = () => {
      const availableDevices = [
        'Apple Watch',
        'Samsung Galaxy Watch',
        'Fitbit',
        'Garmin',
        'Xiaomi Mi Band'
      ];
      setDevices(availableDevices);
      setIsConnected(true);
    };

    connectDevices();

    // Simulate real-time data updates
    const interval = setInterval(() => {
      if (isConnected) {
        setWearableData({
          heartRate: Math.floor(Math.random() * 40) + 60,
          location: {
            lat: 31.9539 + (Math.random() - 0.5) * 0.01,
            lng: 35.9106 + (Math.random() - 0.5) * 0.01
          },
          battery: Math.floor(Math.random() * 30) + 70,
          signal: Math.floor(Math.random() * 30) + 70,
          steps: Math.floor(Math.random() * 1000) + 5000,
          emergency: false,
          fallDetection: false,
          panicButton: false
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const handleEmergency = () => {
    if (wearableData) {
      const emergencyData = { ...wearableData, emergency: true };
      setWearableData(emergencyData);
      onEmergency(emergencyData);
    }
  };

  const handlePanicButton = () => {
    if (wearableData) {
      const panicData = { ...wearableData, panicButton: true };
      setWearableData(panicData);
      onEmergency(panicData);
    }
  };

  if (!isConnected) {
    return (
      <div className="card p-6">
        <div className="text-center">
          <DevicePhoneMobileIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">ربط الأجهزة القابلة للارتداء</h3>
          <p className="text-gray-600 mb-4">
            ربط جهازك القابل للارتداء للحصول على ميزات الأمان والملاحة المتقدمة
          </p>
          <button className="btn-primary">
            ربط جهاز جديد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">الأجهزة المتصلة</h3>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-600 font-medium">متصل</span>
        </div>
      </div>

      {/* Connected Devices */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">الأجهزة المتصلة:</h4>
        <div className="space-y-2">
          {devices.map((device, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <DevicePhoneMobileIcon className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-gray-900">{device}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600">متصل</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Data */}
      {wearableData && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <HeartIcon className="h-6 w-6 text-red-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-red-600">{wearableData.heartRate}</p>
            <p className="text-sm text-gray-600">نبضة/دقيقة</p>
          </div>
          
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <MapPinIcon className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">الموقع</p>
            <p className="text-xs text-gray-500">مُحدّث</p>
          </div>
          
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <BoltIcon className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-600">{wearableData.battery}%</p>
            <p className="text-sm text-gray-600">البطارية</p>
          </div>
          
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Bars3Icon className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-purple-600">{wearableData.signal}%</p>
            <p className="text-sm text-gray-600">الإشارة</p>
          </div>
        </div>
      )}

      {/* Safety Features */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-900 mb-3">ميزات الأمان:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-2">
              <ShieldCheckIcon className="h-5 w-5 text-green-600" />
              <span className="font-medium text-gray-900">كشف السقوط</span>
            </div>
            <p className="text-sm text-gray-600">
              مراقبة تلقائية للحركة وكشف السقوط مع تنبيهات فورية
            </p>
          </div>
          
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-3 mb-2">
              <BellIcon className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-gray-900">زر الطوارئ</span>
            </div>
            <p className="text-sm text-gray-600">
              زر طوارئ سريع للوصول إلى المساعدة في أي وقت
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Controls */}
      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900">أزرار الطوارئ:</h4>
        <div className="flex space-x-4">
          <button
            onClick={handleEmergency}
            className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 font-semibold"
          >
            🚨 طوارئ
          </button>
          <button
            onClick={handlePanicButton}
            className="flex-1 bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-semibold"
          >
            ⚠️ زر الذعر
          </button>
        </div>
      </div>

      {/* Health Monitoring */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">مراقبة الصحة:</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-blue-600">{wearableData?.steps || 0}</p>
            <p className="text-sm text-gray-600">خطوة</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">
              {wearableData ? Math.floor(wearableData.steps * 0.7) : 0}
            </p>
            <p className="text-sm text-gray-600">سعرة حرارية</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600">
              {wearableData ? Math.floor(wearableData.steps / 2000) : 0}
            </p>
            <p className="text-sm text-gray-600">كم</p>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="mt-6 flex justify-between">
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
          إعدادات الأجهزة
        </button>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
          إضافة جهاز
        </button>
      </div>
    </div>
  );
}
