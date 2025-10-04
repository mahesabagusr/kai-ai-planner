import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
const HotelCard = ({
  name,
  rating,
  location,
  pricePerNight,
  facilities = [],
  city,
  isSelected,
  onPress,
  imageUrl,
}) => {
  const formatPrice = (price) => {
    if (!price) return "Hubungi hotel";
    const formattedPrice = Math.floor(price / 1000);
    return `Rp${formattedPrice}K`;
  };

  return (
    <Pressable
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}>
      {/* Image Placeholder */}
      <View style={styles.imageContainer}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            contentFit='cover'
            onError={() => setImageError(true)}
          />
        ) : (
          <Ionicons
            name='image-outline'
            size={32}
            color={theme.colors.textGray}
          />
        )}
      </View>

      {/* Content Container */}
      <View style={styles.contentContainer}>
        {/* Header Row - Name & Rating */}
        <View style={styles.headerRow}>
          <Text
            style={styles.title}
            numberOfLines={1}>
            {name}
          </Text>
          <View style={styles.ratingBadge}>
            <Ionicons
              name='star'
              size={14}
              color='#FF9800'
            />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
        </View>

        {/* Location */}
        <View style={styles.locationRow}>
          <Ionicons
            name='location-outline'
            size={14}
            color='#666666'
          />
          <Text
            style={styles.locationText}
            numberOfLines={1}>
            {location}
          </Text>
        </View>

        {/* Bottom Row - Price*/}
        <View style={styles.bottomRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Mulai dari</Text>
            <Text style={styles.priceValue}>{formatPrice(pricePerNight)}</Text>
            <Text style={styles.priceUnit}>/malam</Text>
          </View>
        </View>

        {/* Selection Button */}
        <View
          style={[
            styles.selectButton,
            isSelected && styles.selectButtonActive,
          ]}>
          <Ionicons
            name={isSelected ? "checkmark" : "add"}
            size={20}
            color={theme.colors.white}
          />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.borderGray,
    alignItems: "center",
  },
  cardSelected: {
    borderColor: theme.colors.primary,
  },
  imageContainer: {
    width: 84,
    height: 84,
    borderRadius: 12,
    backgroundColor: "#F8F9FA",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  contentContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
    position: "relative",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
    flex: 1,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF9800",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 8,
  },
  locationText: {
    fontSize: 13,
    color: "#666666",
    flex: 1,
  },
  distanceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
    flexWrap: "wrap",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingRight: 40,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  priceLabel: {
    fontSize: 11,
    color: theme.colors.textGray,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
  priceUnit: {
    fontSize: 11,
    color: theme.colors.textGray,
  },
  distanceBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  distanceText: {
    fontSize: 11,
    color: theme.colors.textGray,
  },
  selectButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: theme.colors.borderGray,
    justifyContent: "center",
    alignItems: "center",
  },
  selectButtonActive: {
    backgroundColor: theme.colors.primary,
  },
});

export default HotelCard;
