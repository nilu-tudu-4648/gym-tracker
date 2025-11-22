import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

// Mock user data - in real app this would come from API
const USER_STATS = {
  totalWorkouts: 45,
  thisMonthWorkouts: 12,
  currentStreak: 5,
  weeklyGoal: 4,
  nextClass: "Yoga Flow",
  nextClassTime: "6:00 PM",
  caloriesBurned: 2840,
  minutesActive: 1260,
  personalBest: "45 min",
};

const RECENT_WORKOUTS = [
  {
    id: "1",
    type: "Strength Training",
    duration: "45 min",
    calories: 320,
    date: "Today",
    time: "7:00 AM",
  },
  {
    id: "2", 
    type: "Cardio",
    duration: "30 min",
    calories: 250,
    date: "Yesterday",
    time: "6:30 PM",
  },
  {
    id: "3",
    type: "Yoga",
    duration: "60 min", 
    calories: 180,
    date: "Dec 8",
    time: "8:00 AM",
  },
];

const UPCOMING_CLASSES = [
  {
    id: "1",
    name: "Yoga Flow",
    instructor: "Sarah Johnson",
    time: "6:00 PM",
    date: "Today",
    spots: 3,
  },
  {
    id: "2",
    name: "HIIT Training",
    instructor: "Mike Davis", 
    time: "7:00 AM",
    date: "Tomorrow",
    spots: 5,
  },
  {
    id: "3",
    name: "Pilates",
    instructor: "Emily Chen",
    time: "10:00 AM", 
    date: "Dec 12",
    spots: 2,
  },
];

export default function UserDashboardScreen() {
  const { currentTheme } = useTheme();
  const themeColors = Colors[currentTheme];
  const { user } = useAuth();

  const getWorkoutIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "strength training":
        return "barbell";
      case "cardio":
        return "heart";
      case "yoga":
        return "leaf";
      default:
        return "fitness";
    }
  };

  const getWorkoutColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "strength training":
        return "#EF4444";
      case "cardio":
        return "#3B82F6";
      case "yoga":
        return "#10B981";
      default:
        return "#8B5CF6";
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <View>
          <ThemedText type="title" style={styles.welcomeText}>
            Welcome back, {user?.fullName?.split(' ')[0] || 'User'}!
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: themeColors.icon }]}>
            Ready for another great workout?
          </ThemedText>
        </View>
        <TouchableOpacity style={[styles.checkInButton, { backgroundColor: themeColors.tint }]}>
          <Ionicons name="log-in" size={20} color="#fff" />
          <ThemedText style={styles.checkInText}>Check In</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Quick Stats */}
      <ThemedView style={styles.statsContainer}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          This Month
        </ThemedText>
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: themeColors.cardBackground }]}>
            <View style={[styles.statIcon, { backgroundColor: "#DBEAFE" }]}>
              <Ionicons name="fitness" size={20} color="#3B82F6" />
            </View>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_STATS.thisMonthWorkouts}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Workouts
            </ThemedText>
          </View>

          <View style={[styles.statCard, { backgroundColor: themeColors.cardBackground }]}>
            <View style={[styles.statIcon, { backgroundColor: "#FEE2E2" }]}>
              <Ionicons name="flame" size={20} color="#EF4444" />
            </View>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_STATS.currentStreak}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Day Streak
            </ThemedText>
          </View>

          <View style={[styles.statCard, { backgroundColor: themeColors.cardBackground }]}>
            <View style={[styles.statIcon, { backgroundColor: "#F3E8FF" }]}>
              <Ionicons name="time" size={20} color="#8B5CF6" />
            </View>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_STATS.minutesActive}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Minutes
            </ThemedText>
          </View>

          <View style={[styles.statCard, { backgroundColor: themeColors.cardBackground }]}>
            <View style={[styles.statIcon, { backgroundColor: "#DCFCE7" }]}>
              <Ionicons name="flash" size={20} color="#10B981" />
            </View>
            <ThemedText type="defaultSemiBold" style={styles.statValue}>
              {USER_STATS.caloriesBurned}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: themeColors.icon }]}>
              Calories
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Weekly Progress */}
      <ThemedView style={[styles.progressContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Weekly Goal Progress
          </ThemedText>
          <ThemedText style={[styles.progressText, { color: themeColors.tint }]}>
            {USER_STATS.thisMonthWorkouts}/{USER_STATS.weeklyGoal} workouts
          </ThemedText>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { backgroundColor: themeColors.icon + '20' }]}>
            <View 
              style={[
                styles.progressFill, 
                { 
                  backgroundColor: themeColors.tint,
                  width: `${Math.min((USER_STATS.thisMonthWorkouts / USER_STATS.weeklyGoal) * 100, 100)}%`
                }
              ]} 
            />
          </View>
        </View>
      </ThemedView>

      {/* Upcoming Classes */}
      <ThemedView style={[styles.classesContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Upcoming Classes
          </ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.viewAllText, { color: themeColors.tint }]}>
              View All
            </ThemedText>
          </TouchableOpacity>
        </View>
        {UPCOMING_CLASSES.map((classItem) => (
          <TouchableOpacity key={classItem.id} style={[styles.classRow, { borderBottomColor: themeColors.icon + '20' }]}>
            <View style={[styles.classIcon, { backgroundColor: themeColors.tint + '20' }]}>
              <Ionicons name="calendar" size={16} color={themeColors.tint} />
            </View>
            <View style={styles.classInfo}>
              <ThemedText style={[styles.className, { color: themeColors.text }]}>
                {classItem.name}
              </ThemedText>
              <ThemedText style={[styles.classDetails, { color: themeColors.icon }]}>
                {classItem.instructor} • {classItem.time}
              </ThemedText>
            </View>
            <View style={styles.classActions}>
              <ThemedText style={[styles.spotsLeft, { color: themeColors.icon }]}>
                {classItem.spots} spots left
              </ThemedText>
              <TouchableOpacity style={[styles.bookButton, { backgroundColor: themeColors.tint }]}>
                <ThemedText style={styles.bookButtonText}>Book</ThemedText>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ThemedView>

      {/* Recent Workouts */}
      <ThemedView style={[styles.workoutsContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Recent Workouts
          </ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.viewAllText, { color: themeColors.tint }]}>
              View All
            </ThemedText>
          </TouchableOpacity>
        </View>
        {RECENT_WORKOUTS.map((workout) => (
          <View key={workout.id} style={[styles.workoutRow, { borderBottomColor: themeColors.icon + '20' }]}>
            <View 
              style={[
                styles.workoutIcon, 
                { backgroundColor: getWorkoutColor(workout.type) + '20' }
              ]}
            >
              <Ionicons 
                name={getWorkoutIcon(workout.type) as any} 
                size={16} 
                color={getWorkoutColor(workout.type)} 
              />
            </View>
            <View style={styles.workoutInfo}>
              <ThemedText style={[styles.workoutType, { color: themeColors.text }]}>
                {workout.type}
              </ThemedText>
              <ThemedText style={[styles.workoutDetails, { color: themeColors.icon }]}>
                {workout.duration} • {workout.calories} cal
              </ThemedText>
            </View>
            <ThemedText style={[styles.workoutTime, { color: themeColors.icon }]}>
              {workout.date}
            </ThemedText>
          </View>
        ))}
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={[styles.actionsContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Quick Actions
        </ThemedText>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: themeColors.background }]}>
            <Ionicons name="add-circle" size={24} color={themeColors.tint} />
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Log Workout
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: themeColors.background }]}>
            <Ionicons name="calendar" size={24} color={themeColors.tint} />
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Book Class
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: themeColors.background }]}>
            <Ionicons name="person" size={24} color={themeColors.tint} />
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Trainer Session
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionCard, { backgroundColor: themeColors.background }]}>
            <Ionicons name="analytics" size={24} color={themeColors.tint} />
            <ThemedText style={[styles.actionText, { color: themeColors.text }]}>
              Progress
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  checkInButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  checkInText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  statsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statCard: {
    borderRadius: 12,
    padding: 16,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: "center",
  },
  progressContainer: {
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
  progressText: {
    fontSize: 14,
    fontWeight: "500",
  },
  progressBarContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  classesContainer: {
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
  viewAllText: {
    fontSize: 14,
    fontWeight: "500",
  },
  classRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  classIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 2,
  },
  classDetails: {
    fontSize: 12,
  },
  classActions: {
    alignItems: "flex-end",
  },
  spotsLeft: {
    fontSize: 11,
    marginBottom: 4,
  },
  bookButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
  workoutsContainer: {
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
  workoutRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  workoutIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutType: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 2,
  },
  workoutDetails: {
    fontSize: 12,
  },
  workoutTime: {
    fontSize: 11,
  },
  actionsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 24,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actionCard: {
    borderRadius: 12,
    padding: 16,
    flex: 1,
    minWidth: "45%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },
});