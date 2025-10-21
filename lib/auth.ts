export interface User {
  id: string;
  nationalId: string;
  name: string;
  email?: string;
  disabilityType?: string;
  travelBuddy?: {
    id: string;
    name: string;
    rating: number;
    profileImage: string;
  };
  preferences?: {
    language: 'ar' | 'en';
    accessibility: string[];
  };
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  const authData = localStorage.getItem('auth');
  if (!authData) return false;
  
  try {
    const parsed = JSON.parse(authData);
    return parsed.isAuthenticated === true && parsed.user !== null;
  } catch {
    return false;
  }
};

// Get current user
export const getUser = (): User | null => {
  if (typeof window === 'undefined') return null;
  const authData = localStorage.getItem('auth');
  if (!authData) return null;
  
  try {
    const parsed = JSON.parse(authData);
    return parsed.user;
  } catch {
    return null;
  }
};

// Login function (stub implementation)
export const login = (nationalId: string, name: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
  return new Promise((resolve) => {
    // Simulate API call delay
    setTimeout(() => {
      // Stub validation - in real implementation, this would call your backend
      if (nationalId && name && password) {
        const user: User = {
          id: `user_${Date.now()}`,
          nationalId,
          name,
          disabilityType: 'visual', // Default for demo
          preferences: {
            language: 'en',
            accessibility: ['screen-reader', 'high-contrast']
          }
        };
        
        const authState: AuthState = {
          isAuthenticated: true,
          user
        };
        
        localStorage.setItem('auth', JSON.stringify(authState));
        resolve({ success: true, user });
      } else {
        resolve({ success: false, error: 'Invalid credentials' });
      }
    }, 1000);
  });
};

// Logout function
export const logout = (): void => {
  localStorage.removeItem('auth');
  // Redirect to login page
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
};

// Update user preferences
export const updateUserPreferences = (preferences: Partial<User['preferences']>): void => {
  const authData = localStorage.getItem('auth');
  if (!authData) return;
  
  try {
    const parsed = JSON.parse(authData);
    if (parsed.user) {
      parsed.user.preferences = { ...parsed.user.preferences, ...preferences };
      localStorage.setItem('auth', JSON.stringify(parsed));
    }
  } catch {
    // Handle error silently
  }
};
