'use client';

import { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

interface CarouselItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: '1',
    src: '/images/petra.jpg',
    alt: 'موقع البتراء الأثري',
    title: 'البتراء - المدينة الوردية',
    description: 'اكتشف المدينة النبطية القديمة المنحوتة في منحدرات الحجر الرملي الأحمر'
  },
  {
    id: '2',
    src: '/images/dead-sea.jpg',
    alt: 'تجربة الطفو في البحر الميت',
    title: 'البحر الميت',
    description: 'اختبر المياه العلاجية في أخفض نقطة على سطح الأرض'
  },
  {
    id: '3',
    src: '/images/wadi-rum.jpg',
    alt: 'منظر صحراء وادي رم',
    title: 'صحراء وادي رم',
    description: 'استكشف الصحراء الرملية الحمراء المذهلة والتكوينات الصخرية'
  },
  {
    id: '4',
    src: '/images/amman-citadel.jpg',
    alt: 'موقع قلعة عمان الأثري',
    title: 'قلعة عمان',
    description: 'زر الموقع التاريخي على قمة التل مع إطلالة بانورامية على المدينة'
  },
  {
    id: '5',
    src: '/images/jerash.jpg',
    alt: 'آثار جرش الرومانية',
    title: 'جرش - مدينة الألف عمود',
    description: 'امش عبر الآثار الرومانية المحفوظة جيداً والشوارع القديمة'
  }
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, prefersReducedMotion]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? carouselItems.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === carouselItems.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const handleMouseEnter = () => {
    setIsAutoPlaying(false);
  };

  const handleMouseLeave = () => {
    if (!prefersReducedMotion) {
      setIsAutoPlaying(true);
    }
  };

  return (
    <div 
      className="relative w-full h-96 md:h-[500px] rounded-xl overflow-hidden shadow-xl"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="region" 
      aria-label="معرض الصور الدوار"
    >
      {/* Carousel Images */}
      <div className="relative w-full h-full">
        {carouselItems.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            aria-hidden={index !== currentIndex}
          >
            <div 
              className="w-full h-full flex items-center justify-center text-white text-center"
              style={{
                background: item.id === '1' ? 'linear-gradient(135deg, #8B4513, #A0522D)' :
                           item.id === '2' ? 'linear-gradient(135deg, #4682B4, #5F9EA0)' :
                           item.id === '3' ? 'linear-gradient(135deg, #CD853F, #DEB887)' :
                           item.id === '4' ? 'linear-gradient(135deg, #708090, #A9A9A9)' :
                           'linear-gradient(135deg, #D2691E, #F4A460)'
              }}
            >
              <div className="transform transition-transform duration-1000">
                <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">{item.title}</h2>
                <p className="text-xl md:text-2xl opacity-90 drop-shadow-md">{item.description}</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white bg-gradient-to-t from-black/60 to-transparent">
              <h3 className="text-2xl md:text-3xl font-bold mb-2 drop-shadow-lg">
                {item.title}
              </h3>
              <p className="text-lg md:text-xl opacity-90 drop-shadow-md">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-110"
        aria-label="الصورة السابقة"
      >
        <ChevronRightIcon className="h-6 w-6" />
      </button>

      <button
        onClick={goToNext}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-110"
        aria-label="الصورة التالية"
      >
        <ChevronLeftIcon className="h-6 w-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {carouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white hover:scale-125 ${
              index === currentIndex 
                ? 'bg-white shadow-lg' 
                : 'bg-white/60 hover:bg-white/80'
            }`}
            aria-label={`الانتقال إلى الشريحة ${index + 1}`}
          />
        ))}
      </div>

      {/* Screen Reader Announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`صورة ${currentIndex + 1} من ${carouselItems.length}: ${carouselItems[currentIndex].title}`}
      </div>
    </div>
  );
}
