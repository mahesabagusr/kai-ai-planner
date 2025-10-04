import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const CircleButton = ({
  onPress,
  iconName,
  iconSize = 24,
  iconColor = "#2f2f2f",
  backgroundColor = "#f4f4f4",
  size = 44,
  style,
  buttonType,
}) => {
  const getIconName = () => {
    if (buttonType === "back-button") return "chevron-back-outline";
    if (buttonType === "history-button") return "timer-outline";
    return iconName || "add-outline";
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor, width: size, height: size },
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={getIconName()}
          size={iconSize}
          color={iconColor}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  iconContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export default CircleButton;
