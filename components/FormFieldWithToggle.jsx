import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { theme } from "../constants/theme";

const FormFieldWithToggle = ({
  icon = "business-outline",
  label = "Toggle Option",
  value,
  onToggle,
  iconColor,
  labelColor,
}) => {
  const isActive = value;
  const activeIconColor = iconColor || theme.colors.textBlack;
  const activeLabelColor = labelColor || theme.colors.textBlack;

  return (
    <>
      <Pressable
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          padding: 12,
          borderWidth: 1,
          borderColor: theme.colors.borderGray,
          borderRadius: 8,
          backgroundColor: theme.colors.white,
        }}
        onPress={() => {
          onToggle(!value);
        }}>
        <Ionicons
          name={icon}
          size={20}
          color={activeIconColor}
        />
        <Text
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: "600",
            color: activeLabelColor,
          }}>
          {label}
        </Text>
        {/* Custom Toggle Switch */}
        <View
          style={{
            width: 44,
            height: 24,
            borderRadius: 12,
            backgroundColor: isActive
              ? theme.colors.primary
              : theme.colors.borderGray,
            justifyContent: "center",
            paddingHorizontal: 2,
          }}>
          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: theme.colors.white,
              alignSelf: isActive ? "flex-end" : "flex-start",
            }}
          />
        </View>
      </Pressable>
    </>
  );
};

export default FormFieldWithToggle;
