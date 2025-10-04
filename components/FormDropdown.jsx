import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";
import { theme } from "../constants/theme";

const FormDropdown = ({
  icon = "location-outline",
  placeholder = "Select option",
  value,
  onPress,
  style,
  hasError = false,
}) => {
  return (
    <Pressable
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          padding: 12,
          borderWidth: 1,
          borderColor: hasError ? theme.colors.danger : theme.colors.borderGray,
          borderRadius: 8,
          backgroundColor: theme.colors.white,
        },
        style,
      ]}
      onPress={onPress}>
      {/* Icon */}
      <Ionicons
        name={icon}
        size={20}
        color={theme.colors.textBlack}
      />
      <Text
        style={{
          flex: 1,
          fontSize: 14,
          color: value ? theme.colors.textBlack : theme.colors.textGray,
          fontWeight: value ? "500" : "400",
        }}>
        {value || placeholder}
      </Text>
      {hasError ? (
        <Ionicons
          name='alert-circle'
          size={20}
          color={theme.colors.danger}
        />
      ) : (
        <Ionicons
          name='chevron-down'
          size={20}
          color={theme.colors.textBlack}
        />
      )}
    </Pressable>
  );
};

export default FormDropdown;
