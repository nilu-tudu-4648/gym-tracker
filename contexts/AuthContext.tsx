import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthUser, LoginCredentials } from '../types/User';

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; user?: AuthUser }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = '@gym-tracker-auth';

// Mock users for demo - in real app this would connect to your backend
const MOCK_USERS = [
  {
    id: '1',
    email: 'admin@gym.com',
    password: 'admin123',
    fullName: 'Admin User',
    role: 'admin' as const,
  },
  {
    id: '2', 
    email: 'john@email.com',
    password: 'user123',
    fullName: 'John Smith',
    role: 'user' as const,
    membershipType: 'Premium',
    status: 'active' as const,
  },
  {
    id: '3',
    email: 'sarah@email.com', 
    password: 'user123',
    fullName: 'Sarah Johnson',
    role: 'user' as const,
    membershipType: 'Standard',
    status: 'active' as const,
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedAuth = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (storedAuth) {
        const authUser = JSON.parse(storedAuth);
        setUser(authUser);
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; user?: AuthUser }> => {
    try {
      console.log('Login attempt with:', { email: credentials.email, password: credentials.password });
      
      // Mock authentication - replace with real API call
      const mockUser = MOCK_USERS.find(
        u => u.email === credentials.email && u.password === credentials.password
      );

      console.log('Mock user found:', mockUser);

      if (mockUser) {
        const authUser: AuthUser = {
          id: mockUser.id,
          email: mockUser.email,
          fullName: mockUser.fullName,
          role: mockUser.role,
          membershipType: mockUser.membershipType,
          status: mockUser.status,
        };

        console.log('Setting user in storage and state:', authUser);
        await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
        setUser(authUser);
        console.log('Login successful');
        return { success: true, user: authUser };
      }
      console.log('Login failed - no matching user');
      return { success: false };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false };
    }
  };

  const logout = async () => {
    try {
      console.log('Logging out user...');
      await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
      setUser(null);
      console.log('Logout successful');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}