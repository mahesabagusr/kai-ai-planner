import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

/**
 * ItineraryPlaceCard Component
 * A card component for displaying a place in the itinerary
 *
 * @param {Object} props
 * @param {string} props.name - Place name
 * @param {string} props.category - Category name (e.g., Landmark, Kuliner)
 * @param {number} props.rating - Rating value (e.g., 4.5)
 * @param {string} props.openingHours - Opening hours (optional)
 * @param {string} props.priceRange - Price range (optional)
 * @param {boolean} props.isFirst - Is first item in timeline
 * @param {boolean} props.isLast - Is last item in timeline
 */
const ItineraryPlaceCard = ({
  name,
  category,
  rating,
  openingHours,
  priceRange,
  isFirst,
  isLast,
}) => {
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
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 8,
            gap: 8,
          }}>
          <Text style={[styles.placeName, { flex: 1 }]}>{name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{category}</Text>
          </View>
        </View>

        {/* Info Row */}
        {(openingHours || priceRange) && (
          <View style={styles.infoRow}>
            <View style={styles.infoCol}>
              {openingHours && (
                <View style={styles.infoItem}>
                  <Ionicons
                    name='time-outline'
                    size={14}
                    color='#666666'
                  />
                  <Text style={styles.infoText}>{openingHours}</Text>
                </View>
              )}

              {priceRange && (
                <View style={styles.infoItem}>
                  <Ionicons
                    name='wallet-outline'
                    size={14}
                    color='#666666'
                  />
                  <Text style={styles.infoText}>{priceRange}</Text>
                </View>
              )}
            </View>
            {/* Rating Badge */}
            <View
              style={
                (styles.badge,
                {
                  flexDirection: "row",
                })
              }>
              <Ionicons
                name='star'
                size={11}
                color='#FF9800'
              />
              <Text style={[styles.badgeText, { color: "#FF9800" }]}>
                {rating}
              </Text>
            </View>
          </View>
        )}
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
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  placeName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 8,
    flexShrink: 1,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoCol: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 13,
    color: "#666666",
  },
  separator: {
    fontSize: 13,
    color: "#666666",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    gap: 4,
    backgroundColor: theme.colors.lightBackground,
    borderColor: theme.colors.borderGray,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
});

export default ItineraryPlaceCard;
