import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
} from "react-native";
import { theme } from "../constants/theme";

// Enable LayoutAnimation for Android
if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ItinerarySummaryAccordion = ({ summary, formatBudget }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleAccordion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsExpanded(!isExpanded);
  };

  if (!summary) return null;

  // Check if there's any data to show
  const hasData =
    summary.analysis ||
    summary.totalDistance ||
    summary.totalCostPerPerson ||
    summary.routeOptimization;

  if (!hasData) return null;

  return (
    <View style={styles.container}>
      {/* Accordion Header */}
      <Pressable
        style={styles.header}
        onPress={toggleAccordion}
        android_ripple={{ color: "rgba(0,0,0,0.05)" }}>
        <View style={styles.headerLeft}>
          <Ionicons
            name='information-circle'
            size={20}
            color={theme.colors.primary}
          />
          <Text style={styles.headerTitle}>Ringkasan Perjalanan</Text>
        </View>
        <Ionicons
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={theme.colors.textGray}
        />
      </Pressable>

      {/* Accordion Content */}
      {isExpanded && (
        <View style={styles.content}>
          {summary.analysis && (
            <View style={styles.summaryItem}>
              <Ionicons
                name='bulb-outline'
                size={20}
                color={theme.colors.primary}
              />
              <View style={styles.summaryTextContainer}>
                <Text style={styles.summaryLabel}>Analisis AI</Text>
                <Text style={styles.summaryText}>{summary.analysis}</Text>
              </View>
            </View>
          )}

          {summary.routeOptimization && (
            <View style={styles.summaryItem}>
              <Ionicons
                name='map-outline'
                size={20}
                color={theme.colors.primary}
              />
              <View style={styles.summaryTextContainer}>
                <Text style={styles.summaryLabel}>Optimasi Rute</Text>
                <Text style={styles.summaryText}>
                  {summary.routeOptimization}
                </Text>
              </View>
            </View>
          )}

          {summary.totalDistance && (
            <View style={styles.summaryItem}>
              <Ionicons
                name='navigate-outline'
                size={20}
                color={theme.colors.primary}
              />
              <View style={styles.summaryTextContainer}>
                <Text style={styles.summaryLabel}>Total Jarak</Text>
                <Text style={styles.summaryValue}>{summary.totalDistance}</Text>
              </View>
            </View>
          )}

          {summary.totalCostPerPerson && (
            <View style={styles.summaryItem}>
              <Ionicons
                name='wallet-outline'
                size={20}
                color={theme.colors.primary}
              />
              <View style={styles.summaryTextContainer}>
                <Text style={styles.summaryLabel}>
                  Estimasi Biaya Per Orang
                </Text>
                <Text style={styles.summaryValue}>
                  {formatBudget(summary.totalCostPerPerson)}
                </Text>
              </View>
            </View>
          )}

          {summary.costBreakdown && (
            <View style={styles.breakdownContainer}>
              <Text style={styles.breakdownTitle}>Rincian Biaya</Text>
              {summary.costBreakdown.activity_cost && (
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Aktivitas</Text>
                  <Text style={styles.breakdownValue}>
                    {formatBudget(summary.costBreakdown.activity_cost)}
                  </Text>
                </View>
              )}
              {summary.costBreakdown.hotel_cost && (
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Hotel</Text>
                  <Text style={styles.breakdownValue}>
                    {formatBudget(summary.costBreakdown.hotel_cost)}
                  </Text>
                </View>
              )}
              {summary.costBreakdown.transport_cost && (
                <View style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>Transportasi</Text>
                  <Text style={styles.breakdownValue}>
                    {formatBudget(summary.costBreakdown.transport_cost)}
                  </Text>
                </View>
              )}
              {summary.costBreakdown.total && (
                <View style={[styles.breakdownRow, styles.breakdownTotal]}>
                  <Text style={styles.breakdownTotalLabel}>Total</Text>
                  <Text style={styles.breakdownTotalValue}>
                    {formatBudget(summary.costBreakdown.total)}
                  </Text>
                </View>
              )}
            </View>
          )}

          {summary.referencePoint && (
            <View style={styles.referencePoint}>
              <Ionicons
                name='location'
                size={16}
                color={theme.colors.textGray}
              />
              <Text style={styles.referenceText}>
                Titik Referensi: {summary.referencePoint.name}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#F9FAFB",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  content: {
    padding: 16,
    gap: 16,
    backgroundColor: "#fff",
  },
  summaryItem: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  summaryTextContainer: {
    flex: 1,
    gap: 4,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.textGray,
    textTransform: "uppercase",
  },
  summaryText: {
    fontSize: 14,
    color: theme.colors.textBlack,
    lineHeight: 20,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  breakdownContainer: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    gap: 8,
  },
  breakdownTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.textBlack,
    marginBottom: 8,
  },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  breakdownLabel: {
    fontSize: 14,
    color: theme.colors.textGray,
  },
  breakdownValue: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.textBlack,
  },
  breakdownTotal: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  breakdownTotalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.textBlack,
  },
  breakdownTotalValue: {
    fontSize: 16,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  referencePoint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  referenceText: {
    fontSize: 12,
    color: theme.colors.textGray,
    fontStyle: "italic",
  },
});

export default ItinerarySummaryAccordion;
