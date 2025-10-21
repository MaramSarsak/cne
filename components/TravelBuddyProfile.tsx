'use client';

import { useState } from 'react';
import { 
  UserIcon, 
  StarIcon, 
  ChatBubbleLeftRightIcon, 
  PhoneIcon, 
  MapPinIcon,
  ClockIcon,
  HeartIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/outline';

interface TravelBuddyProfileProps {
  buddy: {
    id: string;
    name: string;
    rating: number;
    bio: string;
    experience: string;
    languages: string[];
    specialties: string[];
    availability: string;
    location: string;
    phone: string;
    email: string;
    verified: boolean;
    totalTrips: number;
    responseTime: string;
  };
  onMessage: (buddyId: string) => void;
  onCall: (buddyId: string) => void;
  onRate: (buddyId: string, rating: number) => void;
}

export default function TravelBuddyProfile({ buddy, onMessage, onCall, onRate }: TravelBuddyProfileProps) {
  const [showFullBio, setShowFullBio] = useState(false);
  const [userRating, setUserRating] = useState(0);

  return (
    <div className="card p-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">
              {buddy.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-2xl font-bold text-gray-900">{buddy.name}</h3>
              {buddy.verified && (
                <CheckBadgeIcon className="h-6 w-6 text-blue-500" />
              )}
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <StarIcon className="h-5 w-5 text-yellow-400" />
                <span className="font-semibold">{buddy.rating}</span>
                <span className="text-gray-500">({buddy.totalTrips} رحلة)</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-500">
                <ClockIcon className="h-4 w-4" />
                <span className="text-sm">{buddy.responseTime}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => onMessage(buddy.id)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <ChatBubbleLeftRightIcon className="h-5 w-5" />
            <span>رسالة</span>
          </button>
          <button
            onClick={() => onCall(buddy.id)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <PhoneIcon className="h-5 w-5" />
            <span>اتصال</span>
          </button>
        </div>
      </div>

      {/* Bio Section */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-3">نبذة شخصية</h4>
        <p className="text-gray-600 leading-relaxed">
          {showFullBio ? buddy.bio : buddy.bio.substring(0, 150) + '...'}
        </p>
        {buddy.bio.length > 150 && (
          <button
            onClick={() => setShowFullBio(!showFullBio)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2"
          >
            {showFullBio ? 'عرض أقل' : 'عرض المزيد'}
          </button>
        )}
      </div>

      {/* Experience & Specialties */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">الخبرة</h4>
          <p className="text-gray-600">{buddy.experience}</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">التخصصات</h4>
          <div className="flex flex-wrap gap-2">
            {buddy.specialties.map((specialty, index) => (
              <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Languages & Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">اللغات</h4>
          <div className="flex flex-wrap gap-2">
            {buddy.languages.map((language, index) => (
              <span key={index} className="px-3 py-1 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                {language}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-3">الموقع</h4>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPinIcon className="h-5 w-5" />
            <span>{buddy.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600 mt-2">
            <ClockIcon className="h-5 w-5" />
            <span>{buddy.availability}</span>
          </div>
        </div>
      </div>

      {/* Rating Section */}
      <div className="border-t pt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">تقييم رفيق السفر</h4>
        <div className="flex items-center space-x-2 mb-4">
          {[...Array(5)].map((_, i) => (
            <button
              key={i}
              onClick={() => setUserRating(i + 1)}
              className={`text-2xl transition-colors duration-200 ${
                i < userRating ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              ★
            </button>
          ))}
          {userRating > 0 && (
            <button
              onClick={() => onRate(buddy.id, userRating)}
              className="ml-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
            >
              إرسال التقييم
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
