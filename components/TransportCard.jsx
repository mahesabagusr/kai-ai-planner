import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Switch, Text, View } from "react-native";
import { theme } from "../constants/theme";

/**
 * TransportCard Component
 * A card component for displaying transport option in the itinerary
 *
 * @param {Object} props
 * @param {string} props.transportType - Type of transport (MRT, Bus, etc.)
 * @param {string} props.route - Route description
 * @param {boolean} props.isEnabled - Whether transport is enabled
 * @param {Function} props.onToggle - Handler when toggle is changed
 * @param {boolean} props.isFirst - Is first item in timeline
 * @param {boolean} props.isLast - Is last item in timeline
 */
const TransportCard = ({
  transportType = "MRT",
  route,
  isEnabled,
  onToggle,
  isFirst,
  isLast,
}) => {
  const getTransportIcon = (type) => {
    const icons = {
      MRT: "train-outline",
      Bus: "bus-outline",
      Taxi: "car-outline",
      Walk: "walk-outline",
    };
    return icons[type] || "train-outline";
  };

  return (
    <View style={styles.container}>
      {/* Timeline Indicator */}
      <View style={styles.timelineContainer}>
        {!isFirst && <View style={styles.timelineLine} />}
        <View style={styles.timelineDot} />
        {!isLast && <View style={styles.timelineLine} />}
      </View>

      {/* Card Content */}
      <View style={styles.card}>
        <View style={styles.leftContent}>
          <Ionicons
            name={getTransportIcon(transportType)}
            size={24}
            color='#666666'
          />
          <View style={styles.textContainer}>
            <Text style={styles.title}>Pergi Pakai {transportType}?</Text>
            <Text style={styles.route}>{route}</Text>
          </View>
        </View>

        <Switch
          value={isEnabled}
          onValueChange={onToggle}
          trackColor={{ false: "#E0E0E0", true: theme.colors.primary }}
          thumbColor='#FFFFFF'
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 12,
  },
  timelineContainer: {
    width: 24,
    alignItems: "center",
    marginRight: 16,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: "#E0E0E0",
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#E0E0E0",
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },
  card: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  textContainer: {
    marginLeft: 12,
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 4,
  },
  route: {
    fontSize: 13,
    color: "#999999",
  },
});

export default TransportCard;
