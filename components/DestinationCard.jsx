import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

/**
 * DestinationCard Component
 * A horizontal card component to display destination information
 *
 * @param {Object} props
 * @param {string} props.name - Destination name
 * @param {string} props.category - Category name (Landmark, Kuliner, etc)
 * @param {number} props.rating - Rating value
 * @param {string} props.openingHours - Opening hours text (e.g., "09:00-17:00")
 * @param {number} props.price - Price in IDR (0 for free)
 * @param {string} props.description - Short description
 * @param {string} props.imageUrl - Image URL for the destination
 * @param {boolean} props.isSelected - Selection state
 * @param {Function} props.onPress - Handler when card is pressed
 */
const DestinationCard = ({
  name,
  category,
  rating,
  openingHours,
  price,
  description,
  isSelected,
  onPress,
  imageUrl,
}) => {
  const [imageError, setImageError] = React.useState(false);
  const formatPrice = (priceValue) => {
    if (priceValue === 0) return "Gratis";
    const formattedPrice = Math.floor(priceValue / 1000);
    return `Rp${formattedPrice}K`;
  };

  // Category colors mapping
  const getCategoryIcon = (iconName) => {
    // Normalize category to handle both formats (Landmark, LANDMARK)
    const normalizedCategory = iconName?.toLowerCase();

    const icons = {
      landmark: "location",
      kuliner: "restaurant",
      belanja: "cart",
      alam: "map",
    };
    return icons[normalizedCategory] || "help-outline";
  };

  // Format category name for display (LANDMARK -> Landmark)
  const formatCategoryName = (categoryName) => {
    if (!categoryName) return "";

    // Convert to lowercase first, then capitalize first letter
    const normalized = categoryName.toLowerCase();
    return normalized.charAt(0).toUpperCase() + normalized.slice(1);
  };

  const categoryIcon = getCategoryIcon(category);
  const displayCategory = formatCategoryName(category);

  return (
    <Pressable
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}>
      {/* Image */}
      <View style={styles.imageContainer}>
        {imageUrl && !imageError ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode='cover'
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
        {/* Title */}
        <Text
          style={styles.title}
          numberOfLines={1}>
          {name}
        </Text>

        {/* Info Row - Duration & Price */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons
              name='time-outline'
              size={16}
              color='#666666'
            />
            <Text style={styles.infoText}>{openingHours}</Text>
          </View>

          <Text style={styles.separator}>•</Text>

          <View style={styles.infoItem}>
            <Ionicons
              name='cash-outline'
              size={16}
              color='#666666'
            />
            <Text style={styles.infoText}>{formatPrice(price)}</Text>
          </View>
        </View>

        {/* Badges & Selection Row */}
        <View style={styles.bottomRow}>
          {/* Badges Container */}
          <View style={styles.badgesContainer}>
            {/* Category Badge */}
            <View style={styles.badge}>
              <Ionicons
                name={categoryIcon}
                size={14}
                color={theme.colors.primary}
              />
              <Text style={[styles.badgeText, { color: theme.colors.primary }]}>
                {displayCategory}
              </Text>
            </View>

            {/* Rating Badge */}
            <View style={styles.badge}>
              <Ionicons
                name='star'
                size={11}
                color='#FF9800'
              />
              <Text style={[styles.badgeText, { color: "#FF9800" }]}>
                {rating}
              </Text>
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
              size={24}
              color={theme.colors.white}
            />
          </View>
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
    padding: 12,
    borderWidth: 2,
    borderColor: theme.colors.borderGray,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  contentContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoText: {
    fontSize: 14,
    color: "#666666",
  },
  separator: {
    color: "#666666",
    marginHorizontal: 8,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badgesContainer: {
    flexDirection: "row",
    gap: 8,
    flex: 1,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    gap: 4,
    backgroundColor: theme.colors.lightBackground,
    borderColor: theme.colors.borderGray,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
  },
  selectButton: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: theme.colors.borderGray,
    justifyContent: "center",
    alignItems: "center",
  },
  selectButtonActive: {
    backgroundColor: theme.colors.primary,
  },
});

export default DestinationCard;
