import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Colors } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const { currentTheme } = useTheme();
  const router = useRouter();
  const themeColors = Colors[currentTheme];

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    console.log('Login screen - attempting login with:', { email: email.toLowerCase().trim(), password });
    
    setIsLoading(true);
    try {
      const result = await login({ email: email.toLowerCase().trim(), password });
      console.log('Login screen - login result:', result);
      
      if (result.success && result.user) {
        console.log('Login screen - login successful, redirecting user');
        // Navigate based on user role immediately after successful login
        if (result.user.role === 'admin') {
          router.replace('/(tabs)/dashboard');
        } else {
          router.replace('/(user-tabs)/user-dashboard');
        }
      } else {
        console.log('Login screen - login failed');
        Alert.alert('Login Failed', 'Invalid email or password.\n\nTry:\nAdmin: admin@gym.com / admin123\nUser: john@email.com / user123');
      }
    } catch (error) {
      console.error('Login screen - login error:', error);
      Alert.alert('Error', 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (userType: 'admin' | 'user') => {
    const credentials = userType === 'admin' 
      ? { email: 'admin@gym.com', password: 'admin123' }
      : { email: 'john@email.com', password: 'user123' };
    
    console.log('Login screen - demo login attempt:', userType, credentials);
    
    setEmail(credentials.email);
    setPassword(credentials.password);
    
    // Automatically trigger login with demo credentials
    setIsLoading(true);
    try {
      const result = await login(credentials);
      console.log('Login screen - demo login result:', result);
      
      if (result.success && result.user) {
        console.log('Login screen - demo login successful, redirecting user');
        // Navigate based on user role immediately after successful demo login
        if (result.user.role === 'admin') {
          router.replace('/(tabs)/dashboard');
        } else {
          router.replace('/(user-tabs)/user-dashboard');
        }
      } else {
        Alert.alert('Demo Login Failed', 'Please try again or check console logs');
      }
    } catch (error) {
      console.error('Demo login error:', error);
      Alert.alert('Error', 'An error occurred during demo login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: themeColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={[styles.logoContainer, { backgroundColor: themeColors.tint }]}>
            <Ionicons name="fitness" size={40} color="#fff" />
          </View>
          <ThemedText type="title" style={styles.title}>
            Gym Tracker
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: themeColors.icon }]}>
            Welcome back! Sign in to continue
          </ThemedText>
        </View>

        {/* Login Form */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: themeColors.text }]}>Email</Text>
            <View style={[styles.inputWrapper, { backgroundColor: themeColors.cardBackground, borderColor: themeColors.icon + '30' }]}>
              <Ionicons name="mail-outline" size={20} color={themeColors.icon} />
              <TextInput
                style={[styles.input, { color: themeColors.text }]}
                placeholder="Enter your email"
                placeholderTextColor={themeColors.icon}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: themeColors.text }]}>Password</Text>
            <View style={[styles.inputWrapper, { backgroundColor: themeColors.cardBackground, borderColor: themeColors.icon + '30' }]}>
              <Ionicons name="lock-closed-outline" size={20} color={themeColors.icon} />
              <TextInput
                style={[styles.input, { color: themeColors.text }]}
                placeholder="Enter your password"
                placeholderTextColor={themeColors.icon}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color={themeColors.icon} 
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.loginButton]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Demo Login Options */}
        <View style={styles.demoSection}>
          <ThemedText style={[styles.demoTitle, { color: themeColors.icon }]}>
            Demo Accounts
          </ThemedText>
          <ThemedText style={[{ color: themeColors.icon, fontSize: 12, marginBottom: 10, textAlign: 'center' }]}>
            Admin: admin@gym.com / admin123{'\n'}
            User: john@email.com / user123
          </ThemedText>
          <View style={styles.demoButtons}>
            <TouchableOpacity
              style={[styles.demoButton, { backgroundColor: themeColors.cardBackground, borderColor: themeColors.icon + '30' }]}
              onPress={() => handleDemoLogin('admin')}
              disabled={isLoading}
            >
              <Ionicons name="shield-outline" size={20} color={themeColors.tint} />
              <Text style={[styles.demoButtonText, { color: themeColors.text }]}>Admin Demo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.demoButton, { backgroundColor: themeColors.cardBackground, borderColor: themeColors.icon + '30' }]}
              onPress={() => handleDemoLogin('user')}
              disabled={isLoading}
            >
              <Ionicons name="person-outline" size={20} color={themeColors.tint} />
              <Text style={[styles.demoButtonText, { color: themeColors.text }]}>User Demo</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity>
            <ThemedText style={[styles.forgotPassword, { color: themeColors.tint }]}>
              Forgot Password?
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  form: {
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  loginButton: {
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: 'red',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  demoSection: {
    marginBottom: 32,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  demoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  demoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  demoButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: '500',
  },
});