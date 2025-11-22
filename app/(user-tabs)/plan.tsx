import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";

// Mock plan data - in real app this would come from API
const PLAN_DATA = {
  currentPlan: {
    name: "Premium",
    price: 89.99,
    billingCycle: "monthly",
    startDate: "January 15, 2024",
    endDate: "January 15, 2025",
    autoRenew: true,
    daysRemaining: 45,
  },
  features: [
    { name: "Unlimited Gym Access", included: true },
    { name: "Group Classes", included: true },
    { name: "Personal Training Sessions", included: true, details: "2 sessions/month" },
    { name: "Guest Passes", included: true, details: "5 passes/month" },
    { name: "Locker Rental", included: true },
    { name: "Nutrition Consultation", included: true },
    { name: "Mobile App Access", included: true },
    { name: "Towel Service", included: true },
  ],
  usage: {
    gymVisits: 12,
    classesAttended: 8,
    personalTraining: 1,
    guestPasses: 2,
  },
  limits: {
    gymVisits: "Unlimited",
    classesAttended: "Unlimited", 
    personalTraining: 2,
    guestPasses: 5,
  },
  paymentHistory: [
    {
      id: "1",
      amount: 89.99,
      date: "Dec 15, 2024",
      status: "paid",
      method: "Credit Card",
    },
    {
      id: "2", 
      amount: 89.99,
      date: "Nov 15, 2024",
      status: "paid",
      method: "Credit Card",
    },
    {
      id: "3",
      amount: 89.99,
      date: "Oct 15, 2024", 
      status: "paid",
      method: "Credit Card",
    },
  ]
};

const AVAILABLE_PLANS = [
  {
    name: "Basic",
    price: 29.99,
    features: ["Gym Access", "Locker Access", "Mobile App"],
    popular: false,
  },
  {
    name: "Standard", 
    price: 59.99,
    features: ["Gym Access", "Group Classes", "Locker Access", "Mobile App", "2 Guest Passes"],
    popular: false,
  },
  {
    name: "Premium",
    price: 89.99,
    features: ["Everything in Standard", "Personal Training", "Nutrition Consultation", "5 Guest Passes", "Towel Service"],
    popular: true,
  },
];

export default function PlanScreen() {
  const { currentTheme } = useTheme();
  const themeColors = Colors[currentTheme];
  const { user } = useAuth();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "#10B981";
      case "pending":
        return "#F59E0B";
      case "failed":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  const getUsagePercentage = (used: number, limit: number | string) => {
    if (limit === "Unlimited") return 0;
    return Math.min((used / (limit as number)) * 100, 100);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]} showsVerticalScrollIndicator={false}>
      {/* Current Plan Overview */}
      <ThemedView style={[styles.planOverviewContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.planHeader}>
          <View style={styles.planTitleContainer}>
            <ThemedText type="title" style={styles.planName}>
              {PLAN_DATA.currentPlan.name} Plan
            </ThemedText>
            <View style={[styles.planBadge, { backgroundColor: themeColors.tint }]}>
              <ThemedText style={styles.planBadgeText}>Current</ThemedText>
            </View>
          </View>
          <View style={styles.planPricing}>
            <ThemedText type="title" style={styles.planPrice}>
              ${PLAN_DATA.currentPlan.price}
            </ThemedText>
            <ThemedText style={[styles.planCycle, { color: themeColors.icon }]}>
              /{PLAN_DATA.currentPlan.billingCycle}
            </ThemedText>
          </View>
        </View>

        <View style={styles.planDetails}>
          <View style={styles.planDetailRow}>
            <Ionicons name="calendar-outline" size={16} color={themeColors.icon} />
            <ThemedText style={[styles.planDetailText, { color: themeColors.icon }]}>
              Valid until {PLAN_DATA.currentPlan.endDate}
            </ThemedText>
          </View>
          <View style={styles.planDetailRow}>
            <Ionicons name="time-outline" size={16} color={themeColors.icon} />
            <ThemedText style={[styles.planDetailText, { color: themeColors.icon }]}>
              {PLAN_DATA.currentPlan.daysRemaining} days remaining
            </ThemedText>
          </View>
          <View style={styles.planDetailRow}>
            <Ionicons 
              name={PLAN_DATA.currentPlan.autoRenew ? "sync-outline" : "pause-outline"} 
              size={16} 
              color={themeColors.icon} 
            />
            <ThemedText style={[styles.planDetailText, { color: themeColors.icon }]}>
              Auto-renew {PLAN_DATA.currentPlan.autoRenew ? "enabled" : "disabled"}
            </ThemedText>
          </View>
        </View>

        <View style={styles.planActions}>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: themeColors.tint }]}>
            <ThemedText style={styles.actionButtonText}>Manage Plan</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButtonSecondary, { borderColor: themeColors.tint }]}>
            <ThemedText style={[styles.actionButtonSecondaryText, { color: themeColors.tint }]}>
              Billing
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      {/* Usage This Month */}
      <ThemedView style={[styles.usageContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Usage This Month
        </ThemedText>
        
        <View style={styles.usageGrid}>
          <View style={styles.usageCard}>
            <View style={styles.usageHeader}>
              <Ionicons name="fitness-outline" size={20} color="#3B82F6" />
              <ThemedText style={[styles.usageLabel, { color: themeColors.icon }]}>
                Gym Visits
              </ThemedText>
            </View>
            <ThemedText type="defaultSemiBold" style={styles.usageValue}>
              {PLAN_DATA.usage.gymVisits}
            </ThemedText>
            <ThemedText style={[styles.usageLimit, { color: themeColors.icon }]}>
              of {PLAN_DATA.limits.gymVisits}
            </ThemedText>
          </View>

          <View style={styles.usageCard}>
            <View style={styles.usageHeader}>
              <Ionicons name="people-outline" size={20} color="#10B981" />
              <ThemedText style={[styles.usageLabel, { color: themeColors.icon }]}>
                Classes
              </ThemedText>
            </View>
            <ThemedText type="defaultSemiBold" style={styles.usageValue}>
              {PLAN_DATA.usage.classesAttended}
            </ThemedText>
            <ThemedText style={[styles.usageLimit, { color: themeColors.icon }]}>
              of {PLAN_DATA.limits.classesAttended}
            </ThemedText>
          </View>

          <View style={styles.usageCard}>
            <View style={styles.usageHeader}>
              <Ionicons name="person-outline" size={20} color="#8B5CF6" />
              <ThemedText style={[styles.usageLabel, { color: themeColors.icon }]}>
                PT Sessions
              </ThemedText>
            </View>
            <ThemedText type="defaultSemiBold" style={styles.usageValue}>
              {PLAN_DATA.usage.personalTraining}
            </ThemedText>
            <ThemedText style={[styles.usageLimit, { color: themeColors.icon }]}>
              of {PLAN_DATA.limits.personalTraining}
            </ThemedText>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    backgroundColor: "#8B5CF6",
                    width: `${getUsagePercentage(PLAN_DATA.usage.personalTraining, PLAN_DATA.limits.personalTraining)}%`
                  }
                ]} 
              />
            </View>
          </View>

          <View style={styles.usageCard}>
            <View style={styles.usageHeader}>
              <Ionicons name="person-add-outline" size={20} color="#F59E0B" />
              <ThemedText style={[styles.usageLabel, { color: themeColors.icon }]}>
                Guest Passes
              </ThemedText>
            </View>
            <ThemedText type="defaultSemiBold" style={styles.usageValue}>
              {PLAN_DATA.usage.guestPasses}
            </ThemedText>
            <ThemedText style={[styles.usageLimit, { color: themeColors.icon }]}>
              of {PLAN_DATA.limits.guestPasses}
            </ThemedText>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    backgroundColor: "#F59E0B",
                    width: `${getUsagePercentage(PLAN_DATA.usage.guestPasses, PLAN_DATA.limits.guestPasses)}%`
                  }
                ]} 
              />
            </View>
          </View>
        </View>
      </ThemedView>

      {/* Plan Features */}
      <ThemedView style={[styles.featuresContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Plan Features
        </ThemedText>
        
        {PLAN_DATA.features.map((feature, index) => (
          <View 
            key={index}
            style={[
              styles.featureRow, 
              { 
                borderBottomColor: themeColors.icon + '20',
                borderBottomWidth: index < PLAN_DATA.features.length - 1 ? 1 : 0
              }
            ]}
          >
            <View style={styles.featureLeft}>
              <Ionicons 
                name={feature.included ? "checkmark-circle" : "close-circle"} 
                size={20} 
                color={feature.included ? "#10B981" : "#EF4444"} 
              />
              <ThemedText style={[styles.featureName, { color: themeColors.text }]}>
                {feature.name}
              </ThemedText>
            </View>
            {feature.details && (
              <ThemedText style={[styles.featureDetails, { color: themeColors.icon }]}>
                {feature.details}
              </ThemedText>
            )}
          </View>
        ))}
      </ThemedView>

      {/* Payment History */}
      <ThemedView style={[styles.paymentContainer, { backgroundColor: themeColors.cardBackground }]}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Payment History
          </ThemedText>
          <TouchableOpacity>
            <ThemedText style={[styles.viewAllText, { color: themeColors.tint }]}>
              View All
            </ThemedText>
          </TouchableOpacity>
        </View>
        
        {PLAN_DATA.paymentHistory.map((payment) => (
          <View key={payment.id} style={[styles.paymentRow, { borderBottomColor: themeColors.icon + '20' }]}>
            <View style={styles.paymentInfo}>
              <ThemedText style={[styles.paymentAmount, { color: themeColors.text }]}>
                ${payment.amount}
              </ThemedText>
              <ThemedText style={[styles.paymentMethod, { color: themeColors.icon }]}>
                {payment.method} • {payment.date}
              </ThemedText>
            </View>
            <View style={[styles.paymentStatus, { backgroundColor: getStatusColor(payment.status) + '20' }]}>
              <ThemedText style={[styles.paymentStatusText, { color: getStatusColor(payment.status) }]}>
                {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
              </ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>

      {/* Upgrade Options */}
      <ThemedView style={[styles.upgradeContainer, { backgroundColor: themeColors.cardBackground }]}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Other Plans
        </ThemedText>
        
        {AVAILABLE_PLANS.map((plan, index) => (
          <View 
            key={index}
            style={[
              styles.upgradeCard, 
              { 
                backgroundColor: plan.name === PLAN_DATA.currentPlan.name ? themeColors.tint + '10' : themeColors.background,
                borderColor: plan.popular ? themeColors.tint : themeColors.icon + '20'
              }
            ]}
          >
            <View style={styles.upgradeHeader}>
              <View style={styles.upgradeTitleContainer}>
                <ThemedText type="defaultSemiBold" style={styles.upgradeName}>
                  {plan.name}
                </ThemedText>
                {plan.popular && (
                  <View style={[styles.popularBadge, { backgroundColor: themeColors.tint }]}>
                    <ThemedText style={styles.popularText}>Popular</ThemedText>
                  </View>
                )}
              </View>
              <ThemedText type="defaultSemiBold" style={styles.upgradePrice}>
                ${plan.price}/month
              </ThemedText>
            </View>
            
            <View style={styles.upgradeFeatures}>
              {plan.features.slice(0, 3).map((feature, featureIndex) => (
                <ThemedText key={featureIndex} style={[styles.upgradeFeature, { color: themeColors.icon }]}>
                  • {feature}
                </ThemedText>
              ))}
              {plan.features.length > 3 && (
                <ThemedText style={[styles.upgradeFeature, { color: themeColors.icon }]}>
                  + {plan.features.length - 3} more
                </ThemedText>
              )}
            </View>
            
            {plan.name !== PLAN_DATA.currentPlan.name && (
              <TouchableOpacity style={[styles.upgradeButton, { borderColor: themeColors.tint }]}>
                <ThemedText style={[styles.upgradeButtonText, { color: themeColors.tint }]}>
                  {plan.price > PLAN_DATA.currentPlan.price ? "Upgrade" : "Downgrade"}
                </ThemedText>
              </TouchableOpacity>
            )}
            {plan.name === PLAN_DATA.currentPlan.name && (
              <View style={[styles.currentPlanIndicator, { backgroundColor: themeColors.tint }]}>
                <ThemedText style={styles.currentPlanText}>Current Plan</ThemedText>
              </View>
            )}
          </View>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  planOverviewContainer: {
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
  planHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  planTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  planName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  planBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  planBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "500",
  },
  planPricing: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  planPrice: {
    fontSize: 24,
    fontWeight: "bold",
  },
  planCycle: {
    fontSize: 14,
    marginLeft: 2,
  },
  planDetails: {
    gap: 8,
    marginBottom: 20,
  },
  planDetailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  planDetailText: {
    fontSize: 14,
  },
  planActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  actionButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  actionButtonSecondary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
  },
  actionButtonSecondaryText: {
    fontSize: 14,
    fontWeight: "500",
  },
  usageContainer: {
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
  usageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  usageCard: {
    flex: 1,
    minWidth: "45%",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "rgba(0, 0, 0, 0.02)",
  },
  usageHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  usageLabel: {
    fontSize: 12,
  },
  usageValue: {
    fontSize: 20,
    marginBottom: 2,
  },
  usageLimit: {
    fontSize: 12,
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(0, 0, 0, 0.1)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  featuresContainer: {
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
  featureRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  featureLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  featureName: {
    fontSize: 14,
  },
  featureDetails: {
    fontSize: 12,
  },
  paymentContainer: {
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
  viewAllText: {
    fontSize: 14,
    fontWeight: "500",
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentAmount: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },
  paymentMethod: {
    fontSize: 12,
  },
  paymentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  paymentStatusText: {
    fontSize: 12,
    fontWeight: "500",
  },
  upgradeContainer: {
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
  upgradeCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  upgradeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  upgradeTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  upgradeName: {
    fontSize: 16,
  },
  popularBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  popularText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "500",
  },
  upgradePrice: {
    fontSize: 16,
  },
  upgradeFeatures: {
    marginBottom: 12,
  },
  upgradeFeature: {
    fontSize: 12,
    marginBottom: 2,
  },
  upgradeButton: {
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    borderWidth: 1,
  },
  upgradeButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  currentPlanIndicator: {
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
  },
  currentPlanText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
});