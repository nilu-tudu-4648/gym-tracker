import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

// Mock user profile data - in real app this would come from API
const USER_PROFILE = {
  id: "2",
  fullName: "John Smith",
  email: "john@email.com",
  phone: "+1 (555) 123-4567",
  dateOfBirth: "January 15, 1990",
  gender: "Male",
  address: "123 Main Street, City, State 12345",
  emergencyContactName: "Jane Smith",
  emergencyContactPhone: "+1 (555) 987-6543",
  membershipType: "Premium",
  membershipStart: "January 15, 2024",
  membershipEnd: "January 15, 2025",
  status: "active",
  profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
  totalVisits: 89,
  lastVisit: "Today",
  personalTrainer: "Sarah Johnson",
  fitnessGoals: ["Weight Loss", "Muscle Building", "Endurance"],
  preferredWorkoutTimes: ["Morning", "Evening"],
  medicalConditions: ["None"],
};

const PROFILE_SECTIONS = [
  {
    title: "Personal Information",
    icon: "person",
    items: [
      { label: "Full Name", value: USER_PROFILE.fullName, icon: "person-outline" },
      { label: "Email", value: USER_PROFILE.email, icon: "mail-outline" },
      { label: "Phone", value: USER_PROFILE.phone, icon: "call-outline" },
      { label: "Date of Birth", value: USER_PROFILE.dateOfBirth, icon: "calendar-outline" },
      { label: "Gender", value: USER_PROFILE.gender, icon: "transgender-outline" },
      { label: "Address", value: USER_PROFILE.address, icon: "location-outline" },
    ]
  },
  {
    title: "Emergency Contact",
    icon: "medical",
    items: [
      { label: "Contact Name", value: USER_PROFILE.emergencyContactName, icon: "person-outline" },
      { label: "Contact Phone", value: USER_PROFILE.emergencyContactPhone, icon: "call-outline" },
    ]
  },
  {
    title: "Fitness Profile",
    icon: "fitness",
    items: [
      { label: "Personal Trainer", value: USER_PROFILE.personalTrainer, icon: "person-outline" },
      { label: "Fitness Goals", value: USER_PROFILE.fitnessGoals.join(", "), icon: "trophy-outline" },
      { label: "Preferred Times", value: USER_PROFILE.preferredWorkoutTimes.join(", "), icon: "time-outline" },
      { label: "Medical Conditions", value: USER_PROFILE.medicalConditions.join(", "), icon: "medical-outline" },
    ]
  }
];

export default function ProfileScreen() {
  const { currentTheme } = useTheme();
  const themeColors = Colors[currentTheme];
  const { user } = useAuth();

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <ThemedView style={[styles.headerContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: USER_PROFILE.profilePhoto }} 
              style={styles.avatar}
            />
            <TouchableOpacity style={[styles.editAvatarButton, { backgroundColor: themeColors.tint }]}>
              <Ionicons name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <View style={styles.profileInfo}>
            <ThemedText type="title" style={styles.userName}>
              {USER_PROFILE.fullName}
            </ThemedText>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: "#10B981" }]} />
              <ThemedText style={[styles.statusText, { color: "#10B981" }]}>
                {USER_PROFILE.status.charAt(0).toUpperCase() + USER_PROFILE.status.slice(1)} Member
              </ThemedText>
            </View>
            <ThemedText style={[styles.membershipType, { color: themeColors.icon }]}>
              {USER_PROFILE.membershipType} Plan
            </ThemedText>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={24} color={themeColors.tint} />
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_PROFILE.totalVisits}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Total Visits
            </ThemedText>
          </View>
          <View style={[styles.statDivider, { backgroundColor: themeColors.icon + '20' }]} />
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_PROFILE.lastVisit}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Last Visit
            </ThemedText>
          </View>
          <View style={[styles.statDivider, { backgroundColor: themeColors.icon + '20' }]} />
          <View style={styles.statItem}>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              365 days
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Member Since
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Profile Sections */}
      {PROFILE_SECTIONS.map((section, sectionIndex) => (
        <ThemedView 
          key={sectionIndex}
          style={[styles.sectionContainer, { backgroundColor: themeColors.cardBackground }]}
        >
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Ionicons name={section.icon as any} size={20} color={themeColors.tint} />
              <ThemedText type="subtitle" style={styles.sectionTitle}>
                {section.title}
              </ThemedText>
            </View>
            <TouchableOpacity>
              <Ionicons name="create-outline" size={20} color={themeColors.icon} />
            </TouchableOpacity>
          </View>
          
          {section.items.map((item, itemIndex) => (
            <View 
              key={itemIndex}
              style={[
                styles.infoRow, 
                { 
                  borderBottomColor: themeColors.icon + '20',
                  borderBottomWidth: itemIndex < section.items.length - 1 ? 1 : 0
                }
              ]}
            >
              <View style={styles.infoLeft}>
                <Ionicons name={item.icon as any} size={18} color={themeColors.icon} />
                <ThemedText style={[styles.infoLabel, { color: themeColors.icon }]}>
                  {item.label}
                </ThemedText>
              </View>
              <ThemedText style={[styles.infoValue, { color: themeColors.text }]}>
                {item.value}
              </ThemedText>
            </View>
          ))}
        </ThemedView>
      ))}

      {/* Action Buttons */}
      <ThemedView style={[styles.actionsContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Account Actions
        </ThemedText>
        
        <TouchableOpacity style={[styles.actionRow, { borderBottomColor: themeColors.icon + '20' }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: "#DBEAFE" }]}>
              <Ionicons name="key-outline" size={18} color="#3B82F6" />
            </View>
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Change Password
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionRow, { borderBottomColor: themeColors.icon + '20' }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: "#F3E8FF" }]}>
              <Ionicons name="notifications-outline" size={18} color="#8B5CF6" />
            </View>
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Notification Preferences
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionRow, { borderBottomColor: themeColors.icon + '20' }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: "#DCFCE7" }]}>
              <Ionicons name="shield-checkmark-outline" size={18} color="#10B981" />
            </View>
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Privacy Settings
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionRow}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: "#FEF3C7" }]}>
              <Ionicons name="help-circle-outline" size={18} color="#F59E0B" />
            </View>
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Help & Support
            </ThemedText>
          </View>
          <Ionicons name="chevron-forward" size={18} color={themeColors.icon} />
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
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
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  editAvatarButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "500",
  },
  membershipType: {
    fontSize: 14,
  },
  editButton: {
    padding: 8,
  },
  quickStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 40,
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
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    flex: 1,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
    textAlign: "right",
  },
  actionsContainer: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
  },
});