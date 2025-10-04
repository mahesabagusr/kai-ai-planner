import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { theme } from "../constants/theme";

const CheckboxList = ({ items, checkedItems, onToggle, hasError = false }) => {
  return (
    <View style={{ gap: 12 }}>
      {items.map((item) => {
        const checked = checkedItems[item.key];

        return (
          <Pressable
            key={item.key}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              padding: 12,
              borderWidth: 1,
              borderColor: checked
                ? theme.colors.primary
                : theme.colors.borderGray,
              borderRadius: 8,
              backgroundColor: checked
                ? theme.colors.primaryLight
                : theme.colors.white,
            }}
            onPress={() => onToggle(item.key)}>
            {item.icon && (
              <Ionicons
                name={item.icon}
                size={24}
                color={checked ? theme.colors.primary : theme.colors.textBlack}
              />
            )}
            <Text
              style={{
                flex: 1,
                fontSize: 14,
                fontWeight: checked ? "600" : "400",
                color: checked ? theme.colors.primary : theme.colors.textBlack,
              }}>
              {item.label}
            </Text>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              {item.isWarning && (
                <Ionicons
                  name='alert-circle'
                  size={16}
                  color={theme.colors.warning}
                />
              )}
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  borderWidth: 2,
                  borderColor: checked
                    ? theme.colors.primary
                    : theme.colors.borderGray,
                  backgroundColor: checked
                    ? theme.colors.primary
                    : theme.colors.white,
                  justifyContent: "center",
                  alignItems: "center",
                }}>
                {checked && (
                  <Ionicons
                    name='checkmark'
                    size={16}
                    color={theme.colors.white}
                  />
                )}
              </View>
            </View>
          </Pressable>
        );
      })}
      {hasError && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            padding: 12,
            backgroundColor: theme.colors.dangerLight,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: theme.colors.danger,
          }}>
          <Ionicons
            name='alert-circle'
            size={20}
            color={theme.colors.danger}
          />
          <Text style={{ flex: 1, fontSize: 13, color: theme.colors.danger }}>
            Pilih minimal satu tujuan wisata
          </Text>
        </View>
      )}
    </View>
  );
};

export default CheckboxList;
