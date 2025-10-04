import { Text, View } from "react-native";
import CircleButton from "./CircleButton";

const HeaderNavigation = ({
  buttonLeftType = "back-button",
  buttonRightType = "history-button",
  title = "Rencana Perjalanan",
  subtitle = "Bantu rencanakan perjalanan",
  buttonLeftPress,
  buttonRightPress,
}) => {
  return (
    <>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 12,
        }}>
        <CircleButton
          buttonType={buttonLeftType}
          iconSize={32}
          onPress={buttonLeftPress}
        />

        <View>
          <Text
            style={{
              color: "#fff",
              fontFamily: "Inter",
              fontWeight: "600",
              fontSize: 16,
              lineHeight: 24,
              letterSpacing: 0,
              textAlign: "center",
            }}>
            {title}
          </Text>
          <Text
            style={{
              color: "#fff",
              fontFamily: "Inter",
              fontWeight: "400",
              fontSize: 14,
              lineHeight: 20,
              letterSpacing: 0,
              textAlign: "center",
            }}>
            {subtitle}
          </Text>
        </View>

        <CircleButton
          buttonType={buttonRightType}
          iconSize={32}
          onPress={buttonRightPress}
        />
      </View>
    </>
  );
};

export default HeaderNavigation;
