import React from "react";
import { View } from "react-native";
import FormDropdown from "./FormDropdown";

const GridForm = ({ leftField, rightField, gap = 12 }) => {
  return (
    <View style={{ flexDirection: "row", gap }}>
      <View style={{ flex: 1 }}>
        <FormDropdown
          icon={leftField.icon}
          placeholder={leftField.placeholder}
          value={leftField.value}
          onPress={leftField.onPress}
          hasError={leftField.hasError}
        />
      </View>
      <View style={{ flex: 1 }}>
        <FormDropdown
          icon={rightField.icon}
          placeholder={rightField.placeholder}
          value={rightField.value}
          onPress={rightField.onPress}
          hasError={rightField.hasError}
        />
      </View>
    </View>
  );
};

export default GridForm;
