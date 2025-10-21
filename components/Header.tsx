'use client';

import { useState } from 'react';
import { 
  Bars3Icon, 
  XMarkIcon, 
  UserIcon,
  GlobeAltIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import { User } from '@/lib/auth';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

export default function Header({ user, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLanguage = () => {
    setIsLanguageOpen(!isLanguageOpen);
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🏛️</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              السياحة الأردنية
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="/home" 
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              الرئيسية
            </a>
            <a 
              href="/main-unit" 
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              الوحدة الرئيسية
            </a>
            <a 
              href="/appointments" 
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              المواعيد
            </a>
            <a 
              href="/guide" 
              className="text-gray-700 hover:text-blue-600 transition-all duration-200 font-medium px-3 py-2 rounded-lg hover:bg-blue-50"
            >
              الدليل
            </a>
          </nav>

          {/* User Menu & Language Selector */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors duration-200"
                aria-label="اختيار اللغة"
                aria-expanded={isLanguageOpen}
                aria-haspopup="true"
              >
                <GlobeAltIcon className="h-5 w-5" />
                <span className="text-sm">عربي</span>
              </button>
              
              {isLanguageOpen && (
                <div className="absolute left-0 mt-2 w-32 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                  <button
                    className="block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsLanguageOpen(false)}
                  >
                    العربية
                  </button>
                  <button
                    className="block w-full text-right px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsLanguageOpen(false)}
                  >
                    English
                  </button>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2">
                <UserIcon className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  {user?.name || 'مستخدم'}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors duration-200"
                aria-label="تسجيل الخروج"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span className="text-sm">تسجيل الخروج</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
              aria-label="تبديل القائمة"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-2">
              <a 
                href="/home" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                الرئيسية
              </a>
              <a 
                href="/main-unit" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                الوحدة الرئيسية
              </a>
              <a 
                href="/appointments" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                المواعيد
              </a>
              <a 
                href="/guide" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                الدليل
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
