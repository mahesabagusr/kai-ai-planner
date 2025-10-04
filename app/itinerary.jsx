import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomActionButton from "../components/BottomActionButton";
import DayDivider from "../components/DayDivider";
import FormFieldWithToggle from "../components/FormFieldWithToggle";
import HeaderNavigation from "../components/HeaderNavigation";
import HotelCard from "../components/HotelCard";
import ItineraryPlaceCard from "../components/ItineraryPlaceCard";
import ItinerarySummaryAccordion from "../components/ItinerarySummaryAccordion";
import TransportCard from "../components/TransportCard";
import TripSummaryCard from "../components/TripSummaryCard";
import { theme } from "../constants/theme";

export default function Itinerary() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [isHotelAdded, setIsHotelAdded] = React.useState(true);
  const [isTransportAdded, setIsTransportAdded] = React.useState(false);
  const [selectedHotels, setSelectedHotels] = React.useState([]);
  const [visibleHotelsCount, setVisibleHotelsCount] = React.useState(3);
  const [hotelRecommendations, setHotelRecommendations] = React.useState([]);

  // Parse the trip data from params
  const tripData = {
    city: params.city || "Tidak ada kota",
    cityId: params.cityId || null,
    departureDate: params.departureDate || null,
    returnDate: params.returnDate || null,
    budget: params.budget ? parseInt(params.budget) : null,
    peopleCount: params.peopleCount ? parseInt(params.peopleCount) : null,
    destinations: params.destinations ? JSON.parse(params.destinations) : [],
    stationId: params.stationId || null,
  };

  // Parse API response data from params (already fetched in index.jsx)
  const [itineraryItems, setItineraryItems] = React.useState(
    params.itineraryItems ? JSON.parse(params.itineraryItems) : []
  );
  const [itinerarySummary, setItinerarySummary] = React.useState(
    params.itinerarySummary ? JSON.parse(params.itinerarySummary) : null
  );
  const apiResponseData = params.apiResponse
    ? JSON.parse(params.apiResponse)
    : null;

  // Get available destinations count from params (already fetched in index.jsx)
  const availableDestinations = params.availableDestinations
    ? parseInt(params.availableDestinations)
    : null;

  // Extract hotel recommendations from API response (from hotel_options)
  React.useEffect(() => {
    if (isHotelAdded && apiResponseData?.hotel_options) {
      const hotels = apiResponseData.hotel_options.map((hotel) => ({
        id: hotel.hotel_id,
        name: hotel.name,
        rating: hotel.rating,
        location: hotel.address,
        pricePerNight: hotel.pricePerNight,
        distance: hotel.distance_km,
        image_url: hotel.image_url,
        latitude: hotel.latitude,
        longitude: hotel.longitude,
        city: hotel.city,
      }));

      if (hotels.length > 0) {
        setHotelRecommendations(hotels);
        console.log("[Itinerary] Loaded hotel options:", hotels.length);
      }
    }
  }, [isHotelAdded, apiResponseData]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const months = [
      "Januari",
      "Februari",
      "Maret",
      "April",
      "Mei",
      "Juni",
      "Juli",
      "Agustus",
      "September",
      "Oktober",
      "November",
      "Desember",
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const formatBudget = (value) => {
    if (!value) return "-";
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  const convertRatingToNumber = (ratingString) => {
    if (!ratingString) return 0;
    if (typeof ratingString === "number") return ratingString;

    const ratingMap = {
      ONE_STAR: 1,
      TWO_STAR: 2,
      THREE_STAR: 3,
      FOUR_STAR: 4,
      FIVE_STAR: 5,
    };

    return ratingMap[ratingString.toUpperCase()] || 0;
  };

  const getDuration = () => {
    if (!tripData.departureDate || !tripData.returnDate) return 0;
    const start = new Date(tripData.departureDate);
    const end = new Date(tripData.returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const handleTransportToggle = (itemId, newValue) => {
    setItineraryItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, isEnabled: newValue } : item
      )
    );

    setSelectedTransports((prev) => {
      if (newValue) {
        return [...prev, itemId];
      } else {
        return prev.filter((id) => id !== itemId);
      }
    });
  };

  const renderItineraryItem = ({ item, index }) => {
    const isFirst =
      index === 0 || itineraryItems[index - 1]?.type === "day_divider";
    const isLast =
      index === itineraryItems.length - 1 ||
      itineraryItems[index + 1]?.type === "day_divider";

    switch (item.type) {
      case "place":
        return (
          <ItineraryPlaceCard
            name={item.name}
            category={item.category}
            rating={item.rating}
            openingHours={item.openingHours}
            priceRange={item.priceRange}
            isFirst={isFirst}
            isLast={isLast}
          />
        );
      case "transport":
        if (!isTransportAdded) return null;

        // Check if transport type is KRL, MRT, or LRT
        const transportType = item.transportType?.toLowerCase();
        const isPublicTransport =
          transportType === "krl" ||
          transportType === "mrt" ||
          transportType === "lrt";

        if (!isPublicTransport) return null;

        return (
          <TransportCard
            transportType={item.transportType}
            route={item.route}
            isEnabled={item.isEnabled}
            onToggle={(value) => handleTransportToggle(item.id, value)}
            isFirst={isFirst}
            isLast={isLast}
          />
        );
      case "day_divider":
        return <DayDivider dayLabel={item.dayLabel} />;
      default:
        return null;
    }
  };

  React.useEffect(() => {
    if (!isHotelAdded) {
      setSelectedHotels([]);
    }
  }, [isHotelAdded]);

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={theme.gradients.primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 250 }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <HeaderNavigation
          buttonLeftType='back-button'
          buttonRightType='history-button'
          title='Rencana Perjalanan'
          subtitle={`Hasil rencana perjalanan kamu`}
          buttonLeftPress={() => router.back()}
          buttonRightPress={() => {
            console.log("Save itinerary");
          }}
        />

        {/* Content */}
        <View style={styles.contentSection}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ gap: 20, paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}>
            {/* Trip Summary Card */}
            <TripSummaryCard
              tripData={tripData}
              availableDestinations={availableDestinations}
            />

            <FormFieldWithToggle
              icon='business-outline'
              label='Tambah Hotel?'
              value={isHotelAdded}
              onToggle={(value) => {
                setIsHotelAdded(value);
              }}
            />

            <FormFieldWithToggle
              icon='train-outline'
              label='Rekomendasikan Transportasi'
              value={isTransportAdded}
              onToggle={(value) => {
                setIsTransportAdded(value);
              }}
            />

            {/* Hotel Recommendations Section */}
            {isHotelAdded && hotelRecommendations.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Rekomendasi Hotel</Text>
                <View style={styles.hotelList}>
                  {hotelRecommendations
                    .slice(0, visibleHotelsCount)
                    .map((hotel) => (
                      <HotelCard
                        key={hotel.id}
                        imageUrl={hotel.image_url}
                        distance={`${hotel.distance} km dari stasiun`}
                        name={hotel.name}
                        rating={convertRatingToNumber(hotel.rating)}
                        location={hotel.location}
                        pricePerNight={hotel.pricePerNight}
                        facilities={hotel.facilities}
                        distance={hotel.distance}
                        city={tripData.city}
                        isSelected={selectedHotels.includes(hotel.id)}
                        onPress={() => {
                          // Only allow selecting one hotel at a time
                          setSelectedHotels(
                            (prev) =>
                              prev.includes(hotel.id)
                                ? [] // Deselect if already selected
                                : [hotel.id] // Replace with new selection
                          );
                        }}
                      />
                    ))}
                </View>

                {/* See Others CTA */}
                {hotelRecommendations.length > visibleHotelsCount && (
                  <Pressable
                    style={styles.seeMoreButton}
                    onPress={() => setVisibleHotelsCount((prev) => prev + 3)}>
                    <Text style={styles.seeMoreText}>Lihat Hotel Lainnya</Text>
                  </Pressable>
                )}
              </View>
            )}

            {/* Itinerary Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Itinerary</Text>
                {itinerarySummary && (
                  <View style={styles.aiPoweredBadge}>
                    <Ionicons
                      name='sparkles'
                      size={14}
                      color={theme.colors.primary}
                    />
                    <Text style={styles.aiPoweredText}>AI Powered</Text>
                  </View>
                )}
              </View>

              {/* Summary Information - Accordion */}
              <ItinerarySummaryAccordion
                summary={itinerarySummary}
                formatBudget={formatBudget}
              />

              {itineraryItems.length > 0 ? (
                <FlatList
                  data={itineraryItems}
                  renderItem={renderItineraryItem}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  contentContainerStyle={styles.itineraryList}
                />
              ) : (
                <View style={styles.loadingCard}>
                  <Ionicons
                    name='alert-circle-outline'
                    size={48}
                    color={theme.colors.textGray}
                  />
                  <Text style={styles.loadingText}>
                    Tidak ada data itinerary
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        </View>

        {/* Bottom Actions */}
        <BottomActionButton
          secondaryButton={{
            label: "Edit Destinasi",
            icon: "create-outline",
            variant: "outlined",
            onPress: () => {
              // Navigate to destination selection with trip data
              router.push({
                pathname: "/destination-selection",
                params: {
                  city: tripData.city,
                  departureDate: tripData.departureDate,
                  returnDate: tripData.returnDate,
                  cityId: tripData.cityId,
                  budget: tripData.budget?.toString(),
                  peopleCount: tripData.peopleCount?.toString(),
                  destinations: JSON.stringify(tripData.destinations),
                  stationId: tripData.stationId || "",
                },
              });
            },
          }}
          primaryButton={{
            label: "Lanjut",
            variant: "filled",
            onPress: () => {
              // Navigate to payment screen with trip data
              router.push({
                pathname: "/payment",
                params: {
                  city: tripData.city,
                  departureDate: tripData.departureDate,
                  returnDate: tripData.returnDate,
                  budget: tripData.budget?.toString(),
                  peopleCount: tripData.peopleCount?.toString(),
                  destinations: JSON.stringify(tripData.destinations),
                  selectedHotels: JSON.stringify(selectedHotels),
                  selectedTransports: JSON.stringify(selectedTransports),
                },
              });
            },
          }}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  contentSection: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 24,
    padding: 16,
    paddingBottom: 60,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  aiPoweredBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: theme.colors.primaryLight || "#E0F7FA",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  aiPoweredText: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  itineraryList: {
    paddingVertical: 8,
  },
  loadingCard: {
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
    textAlign: "center",
  },
  errorCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: 12,
    padding: 32,
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#DC2626",
    textAlign: "center",
  },
  errorSubtext: {
    fontSize: 14,
    color: "#991B1B",
    textAlign: "center",
  },
  hotelList: {
    gap: 12,
  },
  seeMoreButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    alignItems: "center",
  },
  seeMoreText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.primary,
  },
});
