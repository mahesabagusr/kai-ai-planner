import { StyleSheet, Text, View } from "react-native";

/**
 * DayDivider Component
 * A divider component to separate different days in the itinerary
 *
 * @param {Object} props
 * @param {string} props.dayLabel - Day label (e.g., "Day 2")
 */
const DayDivider = ({ dayLabel }) => {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.label}>{dayLabel}</Text>
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    marginLeft: 40,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E0E0E0",
  },
  label: {
    fontSize: 13,
    color: "#999999",
    paddingHorizontal: 12,
    fontWeight: "500",
  },
});

export default DayDivider;
