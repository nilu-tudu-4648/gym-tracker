# Gym Tracker - User App Guide

## Overview

The Gym Tracker app now includes a complete user-side interface alongside the existing admin interface. Users can log in, view their personal dashboard, manage their profile, check their membership plan, and adjust settings.

## Features Implemented

### 🔐 Authentication System
- **Login Screen**: Clean, professional login interface with demo account options
- **Role-based Navigation**: Automatic routing to admin or user interface based on user role
- **Session Management**: Persistent login state using AsyncStorage
- **Logout Functionality**: Secure logout with confirmation dialog

### 👤 User Dashboard
- **Personal Stats**: Monthly workout count, current streak, active minutes, calories burned
- **Weekly Progress**: Visual progress bar showing weekly workout goals
- **Upcoming Classes**: Browse and book available classes with instructor details
- **Recent Workouts**: History of recent activities with type, duration, and calories
- **Quick Actions**: Fast access to log workouts, book classes, trainer sessions, and progress

### 📱 User Profile
- **Personal Information**: View and edit contact details, emergency contacts
- **Fitness Profile**: Manage trainer assignments, fitness goals, preferred workout times
- **Account Actions**: Change password, notification preferences, privacy settings
- **Quick Stats**: Total visits, last visit, membership duration

### 💳 Plan Management
- **Current Plan Overview**: Plan details, pricing, renewal status, days remaining
- **Usage Tracking**: Monthly usage of gym visits, classes, personal training, guest passes
- **Plan Features**: Complete list of included features with usage limits
- **Payment History**: Recent payment history with status indicators
- **Plan Comparison**: View and compare available plans with upgrade/downgrade options

### ⚙️ Settings
- **Notifications**: Customize push, email, and SMS notification preferences
- **Reminders**: Configure workout, class, and payment reminders
- **Account Management**: Access to profile editing, password changes, privacy settings
- **App Information**: Version info, terms, privacy policy
- **Logout**: Secure sign out with confirmation

## Demo Accounts

### Admin Account
- **Email**: `admin@gym.com`
- **Password**: `admin123`
- **Access**: Full admin interface with member management, dashboard, payments, and settings

### User Account
- **Email**: `john@email.com` or `sarah@email.com`
- **Password**: `user123`
- **Access**: Personal user interface with dashboard, profile, plan, and settings

## Navigation Flow

1. **Login**: Users start at the login screen
2. **Role Detection**: App automatically detects user role (admin/user)
3. **Interface Routing**: 
   - Admins → Admin tabs (Dashboard, Members, Payments, Settings)
   - Users → User tabs (Dashboard, Profile, Plan, Settings)
4. **Logout**: Returns to login screen

## Key Components

### Context Providers
- `AuthContext`: Manages authentication state and user sessions
- `ThemeContext`: Handles light/dark theme switching

### User Screens
- `user-dashboard.tsx`: Personal workout stats and quick actions
- `profile.tsx`: Personal information and account management
- `plan.tsx`: Membership details and plan comparison
- `user-settings.tsx`: Preferences and logout functionality

### Types
- `User.ts`: User data models and authentication types
- `Member.ts`: Existing member management types

## Theme Support

Both admin and user interfaces fully support:
- Light/Dark theme switching
- Consistent color schemes
- Responsive design
- Icon integration

## Data Management

- **Mock Data**: Currently uses mock data for demonstration
- **AsyncStorage**: Persistent storage for authentication and preferences
- **Real-time Updates**: Ready for API integration

## Getting Started

1. Run the app: `npm start` or `yarn start`
2. Use demo accounts to test both admin and user interfaces
3. Toggle between light and dark themes
4. Test logout/login flow between different user types

## Future Enhancements

The current implementation provides a solid foundation for:
- API integration for real data
- Push notifications
- Workout tracking
- Class booking system
- Payment processing
- Social features
- Fitness goal tracking

## Technical Architecture

- **React Native + Expo**: Cross-platform mobile development
- **Expo Router**: File-based navigation system
- **TypeScript**: Type-safe development
- **AsyncStorage**: Local data persistence
- **Context API**: State management
- **Modular Design**: Reusable components and layouts