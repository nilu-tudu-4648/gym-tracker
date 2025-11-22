export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  membershipType: string;
  membershipStart: string;
  membershipEnd: string;
  status: 'active' | 'expired' | 'suspended';
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  profilePhoto?: string;
  totalVisits: number;
  lastVisit?: string;
  personalTrainer?: string;
  notes?: string;
  // User-specific fields
  preferredWorkoutTimes?: string[];
  fitnessGoals?: string[];
  medicalConditions?: string[];
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: 'admin' | 'user';
  membershipType?: string;
  status?: 'active' | 'expired' | 'suspended';
}

export interface LoginCredentials {
  email: string;
  password: string;
}