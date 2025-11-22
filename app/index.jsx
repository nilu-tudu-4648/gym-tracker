import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading) {
      console.log('Index - User state:', { user: user ? { ...user, password: '[HIDDEN]' } : null, isLoading });
      
      if (!user) {
        console.log('Index - No user, redirecting to login');
        router.replace("/login");
      } else if (user.role === 'admin') {
        console.log('Index - Admin user, redirecting to admin dashboard');
        router.replace("/(tabs)/dashboard");
      } else {
        console.log('Index - Regular user, redirecting to user dashboard');
        router.replace("/(user-tabs)/user-dashboard");
      }
    }
  }, [user, isLoading, router]);

  // Show loading while determining route
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
}
