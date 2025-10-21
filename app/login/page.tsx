'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login, isAuthenticated } from '@/lib/auth';
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Redirect if already authenticated
    if (isAuthenticated()) {
      router.push('/home');
    }
  }, [router]);

  const handleLogin = async (nationalId: string, name: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await login(nationalId, name, password);
      if (result.success) {
        router.push('/home');
      } else {
        setError(result.error || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4">
            <span className="text-2xl">🏛️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            السياحة الميسرة في الأردن
          </h1>
          <p className="text-gray-600 text-lg">
            مرحباً بك في تجربة السفر الشخصية
          </p>
        </div>

        {/* Login Form */}
        <div className="card p-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <LoginForm 
            onSubmit={handleLogin}
            isLoading={isLoading}
            error={error}
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <p>دعم السياحة الميسرة في الأردن</p>
          <div className="mt-2 flex justify-center space-x-4 text-xs">
            <span>🔒 آمن</span>
            <span>♿ ميسر</span>
            <span>🌍 عالمي</span>
          </div>
        </div>
      </div>
    </div>
  );
}
