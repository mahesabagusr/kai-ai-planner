import { theme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

const Chip = ({ icon, iconColor, label }) => {
  return (
    <View
      style={{
        borderWidth: 1,
        flexDirection: "row",
        borderColor: theme.colors.borderGray,
        backgroundColor: "#F9F9F9",
        borderRadius: 4,
        paddingVertical: 4,
        paddingHorizontal: 6,
        alignSelf: "flex-start",
        alignItems: "center",
        maxWidth: 100, // Limit max width to prevent overflow
        flexShrink: 1, // Allow shrinking if needed
      }}>
      <Ionicons
        name={icon}
        size={16}
        color={iconColor}
        style={{ flexShrink: 0 }} // Don't shrink icon
      />
      <Text
        style={{
          fontSize: 12,
          color: iconColor,
          marginLeft: 4,
          fontWeight: "600",
          flexShrink: 1,
        }}
        numberOfLines={1}
        ellipsizeMode='tail'>
        {label}
      </Text>
    </View>
  );
};
export default Chip;
