import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

/**
 * BottomActionButton Component
 * A reusable bottom action button container that can display one or two buttons
 *
 * @param {Object} props
 * @param {Object} props.primaryButton - Primary button configuration
 * @param {string} props.primaryButton.label - Button text
 * @param {string} [props.primaryButton.icon] - Optional Ionicons name
 * @param {Function} props.primaryButton.onPress - Button press handler
 * @param {string} [props.primaryButton.variant] - 'filled' (default) or 'outlined'
 * @param {Object} [props.secondaryButton] - Optional secondary button configuration (same props as primary)
 */
const BottomActionButton = ({ primaryButton, secondaryButton }) => {
  const renderButton = (button, isPrimary = true) => {
    const isFilled = button.variant !== "outlined";
    const buttonStyle = isFilled ? styles.filledButton : styles.outlinedButton;
    const textStyle = isFilled
      ? styles.filledButtonText
      : styles.outlinedButtonText;
    const iconColor = isFilled ? theme.colors.white : theme.colors.primary;

    return (
      <Pressable
        key={button.label}
        style={[styles.button, buttonStyle, !secondaryButton && { flex: 1 }]}
        onPress={button.onPress}>
        {button.icon && (
          <Ionicons
            name={button.icon}
            size={20}
            color={iconColor}
          />
        )}
        <Text style={textStyle}>{button.label}</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {secondaryButton && renderButton(secondaryButton, false)}
      {renderButton(primaryButton, true)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    padding: 16,
    paddingBottom: 24,
    gap: 12,
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderGray,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  filledButton: {
    backgroundColor: theme.colors.primary,
  },
  filledButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  outlinedButton: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  outlinedButtonText: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default BottomActionButton;
