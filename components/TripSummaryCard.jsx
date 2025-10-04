import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

/**
 * TripSummaryCard Component
 * A reusable card to display trip summary information
 *
 * @param {Object} props
 * @param {string} [props.city] - City name (optional if tripData is provided)
 * @param {number} [props.availableDestinations] - Number of available destinations in the city
 * @param {Array} [props.details] - Array of detail items to display (optional if tripData is provided)
 * @param {string} props.details[].icon - Ionicons name
 * @param {string} props.details[].label - Detail label
 * @param {string} props.details[].value - Detail value
 * @param {string} [props.details[].subtext] - Optional subtext
 * @param {Object} [props.tripData] - Trip data object (alternative to individual props)
 * @param {string} props.tripData.city - City name
 * @param {string} props.tripData.departureDate - Departure date
 * @param {string} props.tripData.returnDate - Return date
 * @param {number} props.tripData.budget - Budget amount
 * @param {number} props.tripData.peopleCount - Number of people
 * @param {Array<string>} props.tripData.destinations - Array of destination names
 */
const TripSummaryCard = ({
  city,
  availableDestinations,
  details,
  tripData,
}) => {
  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  // Helper function to format currency
  const formatBudget = (value) => {
    if (!value) return "-";
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  // Helper function to calculate duration
  const getDuration = (departureDate, returnDate) => {
    if (!departureDate || !returnDate) return 0;
    const start = new Date(departureDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  // If tripData is provided, generate details automatically
  let displayCity = city;
  let displayDetails = details;

  if (tripData) {
    displayCity = tripData.city;

    displayDetails = [
      {
        icon: "calendar-outline",
        label: "Tanggal Perjalanan",
        value: `${formatDate(tripData.departureDate)} - ${formatDate(
          tripData.returnDate
        )}`,
        subtext: `${getDuration(
          tripData.departureDate,
          tripData.returnDate
        )} hari perjalanan`,
      },
      {
        icon: "cash-outline",
        label: "Budget",
        value: formatBudget(tripData.budget),
      },
      {
        icon: "people-outline",
        label: "Jumlah Orang",
        value: `${tripData.peopleCount} orang`,
      },
      {
        icon: "map-outline",
        label: "Tujuan Wisata",
        value: Array.isArray(tripData.destinations)
          ? tripData.destinations
              .map((dest) => (typeof dest === "object" ? dest.name : dest))
              .join(", ")
          : tripData.destinations,
      },
    ];
  }

  return (
    <View style={styles.summaryCard}>
      <View style={styles.summaryHeader}>
        <Ionicons
          name='location'
          size={24}
          color={theme.colors.primary}
        />
        <View style={styles.cityInfo}>
          <Text style={styles.summaryTitle}>{displayCity}</Text>
          {availableDestinations !== undefined && (
            <View style={styles.destinationBadge}>
              <Ionicons
                name='location-outline'
                size={12}
                color={theme.colors.primary}
              />
              <Text style={styles.destinationCount}>
                {availableDestinations} destinasi
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.detailsContainer}>
        {displayDetails &&
          displayDetails.map((detail, index) => (
            <View
              key={index}
              style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Ionicons
                  name={detail.icon}
                  size={20}
                  color={theme.colors.textGray}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>{detail.label}</Text>
                <Text style={styles.detailValue}>{detail.value}</Text>
                {detail.subtext && (
                  <Text style={styles.detailSubtext}>{detail.subtext}</Text>
                )}
              </View>
            </View>
          ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.borderGray,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 16,
  },
  cityInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  summaryTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  destinationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  destinationCount: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.borderGray,
    marginBottom: 16,
  },
  detailsContainer: {
    gap: 16,
  },
  detailRow: {
    flexDirection: "row",
    gap: 12,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
  },
  detailLabel: {
    fontSize: 12,
    color: theme.colors.textGray,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  detailSubtext: {
    fontSize: 12,
    color: theme.colors.textGray,
    marginTop: 2,
  },
});

export default TripSummaryCard;
