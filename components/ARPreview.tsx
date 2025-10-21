'use client';

import { useState, useRef } from 'react';
import { 
  EyeIcon, 
  CameraIcon, 
  PlayIcon, 
  PauseIcon,
  ArrowsPointingOutIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

interface ARPreviewProps {
  location: {
    id: string;
    name: string;
    description: string;
    coordinates: { lat: number; lng: number };
    accessibility: string[];
    arContent?: {
      type: '360' | 'ar' | 'vr';
      url: string;
      thumbnail: string;
    };
  };
  onClose: () => void;
}

export default function ARPreview({ location, onClose }: ARPreviewProps) {
  const [viewMode, setViewMode] = useState<'360' | 'ar' | 'vr'>('360');
  const [isPlaying, setIsPlaying] = useState(false);
  const [deviceType, setDeviceType] = useState<'mobile' | 'desktop'>('mobile');
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{location.name}</h3>
            <p className="text-gray-600">{location.description}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        {/* View Mode Selector */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode('360')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  viewMode === '360' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                360° عرض
              </button>
              <button
                onClick={() => setViewMode('ar')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'ar' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                AR عرض
              </button>
              <button
                onClick={() => setViewMode('vr')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'vr' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                }`}
              >
                VR عرض
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setDeviceType('mobile')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  deviceType === 'mobile' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <DevicePhoneMobileIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => setDeviceType('desktop')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  deviceType === 'desktop' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                }`}
              >
                <ComputerDesktopIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Preview Content */}
        <div className="p-6">
          {viewMode === '360' && (
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <EyeIcon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">عرض 360 درجة</h4>
                  <p className="text-gray-600 mb-4">
                    استكشف {location.name} بتقنية 360 درجة
                  </p>
                  <div className="flex items-center justify-center space-x-4">
                    <button
                      onClick={handlePlay}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                    >
                      {isPlaying ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
                      <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
                    </button>
                    <button
                      onClick={handleFullscreen}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                    >
                      <ArrowsPointingOutIcon className="h-5 w-5" />
                      <span>ملء الشاشة</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'ar' && (
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-pink-200 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <CameraIcon className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">الواقع المعزز</h4>
                  <p className="text-gray-600 mb-4">
                    استخدم كاميرا هاتفك لرؤية {location.name} في الواقع المعزز
                  </p>
                  <div className="bg-white rounded-lg p-4 shadow-lg">
                    <p className="text-sm text-gray-600 mb-2">تعليمات الاستخدام:</p>
                    <ul className="text-sm text-gray-600 text-right space-y-1">
                      <li>• وجه الكاميرا نحو الأرضية</li>
                      <li>• انتظر حتى تظهر النقاط المرجعية</li>
                      <li>• حرك الهاتف لاستكشاف الموقع</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {viewMode === 'vr' && (
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-teal-200 rounded-xl h-96 flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <EyeIcon className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">الواقع الافتراضي</h4>
                  <p className="text-gray-600 mb-4">
                    استكشف {location.name} بتقنية الواقع الافتراضي
                  </p>
                  <div className="bg-white rounded-lg p-4 shadow-lg">
                    <p className="text-sm text-gray-600 mb-2">متطلبات VR:</p>
                    <ul className="text-sm text-gray-600 text-right space-y-1">
                      <li>• نظارات VR أو هاتف ذكي</li>
                      <li>• تطبيق VR متوافق</li>
                      <li>• مساحة آمنة للحركة</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Accessibility Information */}
          <div className="mt-6 bg-blue-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-900 mb-3">ميزات إمكانية الوصول:</h5>
            <div className="flex flex-wrap gap-2">
              {location.accessibility.map((feature, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mt-6">
            <button className="btn-primary flex-1">
              احجز الجولة
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              مشاركة
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              حفظ للمفضلة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
