import { theme } from "@/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Chip from "./Chip";

const TripRecomendationCard = ({
  cityLabel = "kota",
  category = "category",
  people = 0,
  duration = 0,
  budget = 0,
  navigateToDetails,
}) => {
  return (
    <>
      <View style={styles.cardContainer}>
        {/* top */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "nowrap",
          }}>
          {/* City Label */}
          <Text
            style={{
              fontWeight: "600",
              fontSize: 18,
              lineHeight: 28,
              flex: 1,
              marginRight: 8,
            }}
            numberOfLines={1}
            ellipsizeMode='tail'>
            {cityLabel}
          </Text>
          <View
            style={{
              flexDirection: "row",
              gap: 4,
              flexShrink: 1,
              flexWrap: "nowrap",
              alignItems: "center",
            }}>
            {/* Category Chip */}
            <Chip
              icon='location'
              iconColor={theme.colors.blue}
              label={category}
            />
            <Chip
              icon='person'
              iconColor={theme.colors.green}
              label={`${people}`}
            />
            <Chip
              icon='calendar-clear'
              iconColor={theme.colors.warning}
              label={`${duration} Hari`}
            />
          </View>
        </View>
        <View
          style={{
            height: 1,
            backgroundColor: theme.colors.borderGray,
          }}
        />
        {/* bottom */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text
              style={{
                fontSize: 14,
                lineHeight: 20,
                color: theme.colors.textGray,
              }}>
              Budget:
            </Text>
            <Text
              style={{
                fontSize: 16,
                lineHeight: 24,
                fontWeight: "600",
                color: theme.colors.textBlack,
              }}
              numberOfLines={1}
              ellipsizeMode='tail'>
              {`Rp ${budget.toLocaleString()}`}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Pressable
              style={{
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 8,
                backgroundColor: theme.colors.blue,
              }}
              onPress={navigateToDetails}>
              <Text
                style={{
                  fontSize: 14,
                  lineHeight: 20,
                  color: theme.colors.white,
                  fontWeight: "600",
                  textAlign: "center",
                }}>
                {"Lihat Trip"}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: theme.colors.borderGray,
    borderRadius: 12,
    elevation: 2,
  },
});

export default TripRecomendationCard;
