import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

export default function UserSettingsScreen() {
  const { currentTheme } = useTheme();
  const themeColors = Colors[currentTheme];
  const { user, logout } = useAuth();
  const router = useRouter();

  // Local state for settings
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [workoutReminders, setWorkoutReminders] = useState(true);
  const [classReminders, setClassReminders] = useState(true);
  const [paymentReminders, setPaymentReminders] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace('/login');
          },
        },
      ]
    );
  };

  const SETTINGS_SECTIONS = [
    {
      title: "Notifications",
      items: [
        {
          label: "Push Notifications",
          value: pushNotifications,
          onToggle: setPushNotifications,
          type: "toggle",
          icon: "notifications-outline",
        },
        {
          label: "Email Notifications",
          value: emailNotifications,
          onToggle: setEmailNotifications,
          type: "toggle",
          icon: "mail-outline",
        },
        {
          label: "SMS Notifications",
          value: smsNotifications,
          onToggle: setSmsNotifications,
          type: "toggle",
          icon: "chatbubble-outline",
        },
      ]
    },
    {
      title: "Reminders",
      items: [
        {
          label: "Workout Reminders",
          value: workoutReminders,
          onToggle: setWorkoutReminders,
          type: "toggle",
          icon: "fitness-outline",
        },
        {
          label: "Class Reminders",
          value: classReminders,
          onToggle: setClassReminders,
          type: "toggle",
          icon: "people-outline",
        },
        {
          label: "Payment Reminders",
          value: paymentReminders,
          onToggle: setPaymentReminders,
          type: "toggle",
          icon: "card-outline",
        },
      ]
    },
    {
      title: "Account",
      items: [
        {
          label: "Edit Profile",
          type: "navigation",
          icon: "person-outline",
          onPress: () => console.log("Edit Profile"),
        },
        {
          label: "Change Password",
          type: "navigation",
          icon: "key-outline",
          onPress: () => console.log("Change Password"),
        },
        {
          label: "Privacy Settings",
          type: "navigation",
          icon: "shield-outline",
          onPress: () => console.log("Privacy Settings"),
        },
        {
          label: "Linked Accounts",
          type: "navigation",
          icon: "link-outline",
          onPress: () => console.log("Linked Accounts"),
        },
      ]
    },
    {
      title: "Preferences",
      items: [
        {
          label: "Workout Tracking",
          type: "navigation",
          icon: "analytics-outline",
          onPress: () => console.log("Workout Tracking"),
        },
        {
          label: "Units & Measurements",
          type: "navigation",
          icon: "speedometer-outline",
          onPress: () => console.log("Units & Measurements"),
        },
        {
          label: "Data Export",
          type: "navigation", 
          icon: "download-outline",
          onPress: () => console.log("Data Export"),
        },
      ]
    },
    {
      title: "Support",
      items: [
        {
          label: "Help Center",
          type: "navigation",
          icon: "help-circle-outline",
          onPress: () => console.log("Help Center"),
        },
        {
          label: "Contact Support",
          type: "navigation",
          icon: "chatbubble-ellipses-outline",
          onPress: () => console.log("Contact Support"),
        },
        {
          label: "Report Issue",
          type: "navigation",
          icon: "bug-outline",
          onPress: () => console.log("Report Issue"),
        },
        {
          label: "Rate App",
          type: "navigation",
          icon: "star-outline",
          onPress: () => console.log("Rate App"),
        },
      ]
    }
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]} showsVerticalScrollIndicator={false}>
      {/* User Info Header */}
      <ThemedView style={[styles.userContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.userInfo}>
          <View style={[styles.userAvatar, { backgroundColor: themeColors.tint }]}>
            <ThemedText style={styles.userInitial}>
              {user?.fullName?.charAt(0) || 'U'}
            </ThemedText>
          </View>
          <View style={styles.userDetails}>
            <ThemedText type="defaultSemiBold" style={styles.userName}>
              {user?.fullName || 'User'}
            </ThemedText>
            <ThemedText style={[styles.userEmail, { color: themeColors.icon }]}>
              {user?.email || 'user@email.com'}
            </ThemedText>
            <ThemedText style={[styles.userPlan, { color: themeColors.tint }]}>
              {user?.membershipType || 'Premium'} Member
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Settings Sections */}
      {SETTINGS_SECTIONS.map((section, sectionIndex) => (
        <ThemedView 
          key={sectionIndex}
          style={[styles.sectionContainer, { backgroundColor: themeColors.cardBackground }]}
        >
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            {section.title}
          </ThemedText>
          
          {section.items.map((item, itemIndex) => (
            <TouchableOpacity
              key={itemIndex}
              style={[
                styles.settingRow,
                {
                  borderBottomColor: themeColors.icon + '20',
                  borderBottomWidth: itemIndex < section.items.length - 1 ? 1 : 0
                }
              ]}
              onPress={item.onPress}
              disabled={item.type === 'toggle'}
            >
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: themeColors.tint + '20' }]}>
                  <Ionicons name={item.icon as any} size={18} color={themeColors.tint} />
                </View>
                <ThemedText style={[styles.settingLabel, { color: themeColors.text }]}>
                  {item.label}
                </ThemedText>
              </View>
              
              {item.type === 'toggle' ? (
                <Switch
                  value={item.value as boolean}
                  onValueChange={item.onToggle}
                  trackColor={{ false: themeColors.icon + '30', true: themeColors.tint + '60' }}
                  thumbColor={item.value ? themeColors.tint : '#f4f3f4'}
                />
              ) : (
                <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
              )}
            </TouchableOpacity>
          ))}
        </ThemedView>
      ))}

      {/* App Information */}
      <ThemedView style={[styles.appInfoContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          About
        </ThemedText>
        
        <View style={[styles.infoRow, { borderBottomColor: themeColors.icon + '20' }]}>
          <ThemedText style={[styles.infoLabel, { color: themeColors.icon }]}>
            App Version
          </ThemedText>
          <ThemedText style={[styles.infoValue, { color: themeColors.text }]}>
            1.0.0
          </ThemedText>
        </View>
        
        <TouchableOpacity style={styles.infoRow}>
          <ThemedText style={[styles.infoLabel, { color: themeColors.icon }]}>
            Terms of Service
          </ThemedText>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.infoRow}>
          <ThemedText style={[styles.infoLabel, { color: themeColors.icon }]}>
            Privacy Policy
          </ThemedText>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>
      </ThemedView>

      {/* Logout Button */}
      <ThemedView style={styles.logoutContainer}>
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: "#FEE2E2" }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <ThemedText style={[styles.logoutText, { color: "#EF4444" }]}>
            Sign Out
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  userContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  userInitial: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 2,
  },
  userPlan: {
    fontSize: 12,
    fontWeight: "500",
  },
  sectionContainer: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  appInfoContainer: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  logoutContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
  },
});