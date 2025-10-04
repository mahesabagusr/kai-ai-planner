import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomActionButton from "../components/BottomActionButton";
import DestinationCard from "../components/DestinationCard";
import HeaderNavigation from "../components/HeaderNavigation";
import { theme } from "../constants/theme";
import { getDestinationsByCityAndCategory } from "../services/destinationService";
import {
  getCustomItinerary,
  getItinerarySummary,
  transformItineraryResponse,
} from "../services/itineraryService";

export default function DestinationSelection() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Parse trip data from params
  const tripData = {
    city: params.city || "Tidak ada kota",
    cityId: params.cityId || null, // City ID for API call
    departureDate: params.departureDate || null,
    returnDate: params.returnDate || null,
    budget: params.budget ? parseInt(params.budget) : null,
    peopleCount: params.peopleCount ? parseInt(params.peopleCount) : null,
    destinations: params.destinations ? JSON.parse(params.destinations) : [],
    stationId: params.stationId || null,
  };

  // State untuk destinasi yang dipilih
  const [selectedDestinations, setSelectedDestinations] = useState([]);

  // State untuk tracking berapa banyak destinasi yang ditampilkan per kategori
  const [visibleCount, setVisibleCount] = useState({});

  // State untuk data dari API
  const [destinationsData, setDestinationsData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isGeneratingItinerary, setIsGeneratingItinerary] = useState(false);

  // Fetch destinations from API
  useEffect(() => {
    console.log("[DestinationSelection] tripData:", tripData);

    const fetchDestinations = async () => {
      if (!tripData.cityId || tripData.destinations.length === 0) {
        console.log("[DestinationSelection] Missing cityId or destinations");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        console.log(
          "[DestinationSelection] Fetching destinations for city:",
          tripData.cityId
        );
        console.log(
          "[DestinationSelection] Categories:",
          tripData.destinations
        );

        // Fetch destinations for each category
        const fetchPromises = tripData.destinations.map(async (categoryObj) => {
          try {
            // Extract key and name from category object
            const categoryKey = categoryObj.key || categoryObj;
            const categoryName = categoryObj.name || categoryKey;

            // Convert category key to uppercase (API expects LANDMARK, KULINER, etc.)

            console.log(
              `[DestinationSelection] Fetching ${categoryKey} destinations...`
            );

            const response = await getDestinationsByCityAndCategory(
              tripData.cityId,
              categoryKey
            );

            console.log(
              `[DestinationSelection] ${categoryKey} response:`,
              response
            );

            // Check if response has data
            if (response && response.data && Array.isArray(response.data)) {
              // Transform API data to match component format
              const transformedDestinations = response.data.map((dest) => ({
                id: dest.destination_id,
                destination_id: dest.destination_id,
                name: dest.name,
                category: dest.category,
                rating: dest.rating,
                price: 0, // API doesn't provide price, set to 0 or calculate from other fields
                openingHours:
                  dest.opening_hours && dest.opening_hours.length > 0
                    ? `${dest.opening_hours[0].open}-${dest.opening_hours[0].close}`
                    : "Tidak tersedia",
                opening_hours: dest.opening_hours,
                description: dest.description,
                image_url: dest.image_url,
                address: dest.address,
                latitude: dest.latitude,
                longitude: dest.longitude,
                city_id: dest.city_id,
                transport_available: dest.transport_available,
              }));

              console.log(
                `[DestinationSelection] Transformed ${transformedDestinations.length} ${categoryKey} destinations`
              );

              return {
                key: categoryKey.toLowerCase(),
                name: categoryName,
                destinations: transformedDestinations,
              };
            }

            return {
              key: categoryKey.toLowerCase(),
              name: categoryName,
              destinations: [],
            };
          } catch (err) {
            const categoryKey = categoryObj.key || categoryObj;
            const categoryName = categoryObj.name || categoryKey;
            return {
              key: categoryKey.toLowerCase(),
              name: categoryName,
              destinations: [],
            };
          }
        });

        const results = await Promise.all(fetchPromises);

        // Transform results into object for easy access
        const dataObject = {};
        results.forEach((result) => {
          dataObject[result.key] = {
            name: result.name,
            destinations: result.destinations,
          };
        });

        console.log(
          "[DestinationSelection] Final destinations data:",
          dataObject
        );
        setDestinationsData(dataObject);
      } catch (err) {
        console.error(
          "[DestinationSelection] Error fetching destinations:",
          err
        );
        setError("Gagal memuat destinasi. Silakan coba lagi.");
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, [tripData.cityId, JSON.stringify(tripData.destinations)]);

  // Get destinations grouped by categories
  const getGroupedDestinations = () => {
    const grouped = [];
    tripData.destinations.forEach((categoryObj) => {
      // Handle both string and object format
      const categoryKey = categoryObj.key || categoryObj;
      const categoryName = categoryObj.name || categoryKey;
      const key = categoryKey.toLowerCase();

      // Get destinations from state
      const categoryData = destinationsData[key];
      const destinations = categoryData?.destinations || [];

      if (destinations.length > 0) {
        grouped.push({
          category: categoryName,
          key: key,
          destinations: destinations,
        });
      }
    });
    return grouped;
  };

  const groupedDestinations = getGroupedDestinations();
  const totalDestinations = groupedDestinations.reduce(
    (sum, group) => sum + group.destinations.length,
    0
  );

  const toggleDestination = (destinationId) => {
    setSelectedDestinations((prev) => {
      if (prev.includes(destinationId)) {
        return prev.filter((id) => id !== destinationId);
      }
      return [...prev, destinationId];
    });
  };

  // Get visible destinations count for a category
  const getVisibleDestinations = (category, destinations) => {
    const currentCount = visibleCount[category] || 3;
    return destinations.slice(0, currentCount);
  };

  // Check if category has more destinations to show
  const hasMoreDestinations = (category, destinations) => {
    const currentCount = visibleCount[category] || 3;
    return destinations.length > currentCount;
  };

  // Load more destinations for a category (in increments of 3)
  const loadMoreDestinations = (category) => {
    setVisibleCount((prev) => ({
      ...prev,
      [category]: (prev[category] || 3) + 3,
    }));
  };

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
          title='Edit Tujuan Wisata'
          subtitle={"Sesuaikan tujuan wisatamu"}
          buttonLeftPress={() => router.back()}
          buttonRightPress={() => {
            console.log("History");
          }}
        />

        {/* Content */}
        <View style={styles.contentSection}>
          {/* Info Banner */}
          <View style={styles.infoBanner}>
            <Ionicons
              name='information-circle-outline'
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.infoBannerText}>
              Pilih destinasi yang ingin kamu kunjungi. Kamu bisa pilih lebih
              dari satu.
            </Text>
          </View>

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}>
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator
                  size='large'
                  color={theme.colors.primary}
                />
                <Text style={styles.loadingText}>Memuat destinasi...</Text>
              </View>
            ) : error ? (
              <View style={styles.errorContainer}>
                <Ionicons
                  name='alert-circle-outline'
                  size={64}
                  color={theme.colors.error}
                />
                <Text style={styles.errorText}>{error}</Text>
                <Pressable
                  style={styles.retryButton}
                  onPress={() => {
                    // Trigger re-fetch by updating a dummy state
                    setError(null);
                    setLoading(true);
                  }}>
                  <Text style={styles.retryButtonText}>Coba Lagi</Text>
                </Pressable>
              </View>
            ) : totalDestinations > 0 ? (
              groupedDestinations.map((group, groupIndex) => (
                <View
                  key={group.key || group.category}
                  style={styles.categorySection}>
                  {/* Category Header */}
                  <View style={styles.categoryHeader}>
                    <Text style={styles.categoryTitle}>{group.category}</Text>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryCount}>
                        {group.destinations.length} destinasi
                      </Text>
                    </View>
                  </View>

                  {/* Destinations List */}
                  <View style={styles.destinationsList}>
                    {getVisibleDestinations(
                      group.key || group.category,
                      group.destinations
                    ).map((destination) => {
                      // Support both API format (destination_id) and mock format (id)
                      const destinationId =
                        destination.destination_id || destination.id;

                      return (
                        <DestinationCard
                          key={destinationId}
                          imageUrl={destination.image_url}
                          name={destination.name}
                          category={destination.category || group.category}
                          rating={destination.rating}
                          openingHours={destination.openingHours}
                          price={destination.price || 0}
                          isSelected={selectedDestinations.includes(
                            destinationId
                          )}
                          onPress={() => toggleDestination(destinationId)}
                        />
                      );
                    })}

                    {/* Load More Button */}
                    {hasMoreDestinations(
                      group.key || group.category,
                      group.destinations
                    ) && (
                      <Pressable
                        style={styles.loadMoreButton}
                        onPress={() =>
                          loadMoreDestinations(group.key || group.category)
                        }>
                        <Text style={styles.loadMoreText}>
                          Lihat Lebih Banyak
                        </Text>
                        <Ionicons
                          name='chevron-down'
                          size={20}
                          color={theme.colors.primary}
                        />
                      </Pressable>
                    )}
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Ionicons
                  name='location-outline'
                  size={64}
                  color={theme.colors.textGray}
                />
                <Text style={styles.emptyStateText}>
                  Tidak ada destinasi tersedia
                </Text>
                <Text style={styles.emptyStateSubtext}>
                  Pilih kategori destinasi terlebih dahulu
                </Text>
              </View>
            )}
          </ScrollView>
        </View>

        {/* Bottom Actions */}
        <BottomActionButton
          primaryButton={{
            label: isGeneratingItinerary
              ? "Membuat..."
              : `Lanjutkan (${selectedDestinations.length})`,
            icon: "arrow-forward-outline",
            variant: "filled",
            disabled: isGeneratingItinerary,
            onPress: async () => {
              if (selectedDestinations.length === 0) {
                alert("Pilih minimal satu destinasi");
                return;
              }

              setIsGeneratingItinerary(true);

              try {
                console.log(tripData.stationId);
                console.log(selectedDestinations);
                console.log(tripData.budget);
                console.log(tripData.peopleCount);

                // Step 2: Call custom itinerary API
                console.log(
                  "[DestinationSelection] Generating custom itinerary with:",
                  {
                    destinationIds: selectedDestinations,
                    station_id: tripData.stationId,
                    budget: tripData.budget,
                    peopleCount: tripData.peopleCount,
                  }
                );

                const response = await getCustomItinerary({
                  destinationIds: selectedDestinations,
                  station_id: tripData.stationId,
                  budget: tripData.budget,
                  peopleCount: tripData.peopleCount,
                });

                if (response.status && response.data) {
                  // Transform API response
                  const transformedItems = transformItineraryResponse(response);
                  const summary = getItinerarySummary(response);

                  console.log(
                    "[DestinationSelection] Successfully generated custom itinerary"
                  );

                  // Navigate to itinerary with custom data
                  router.push({
                    pathname: "/itinerary",
                    params: {
                      city: tripData.city,
                      cityId: tripData.cityId,
                      departureDate: tripData.departureDate,
                      returnDate: tripData.returnDate,
                      budget: tripData.budget.toString(),
                      peopleCount: tripData.peopleCount.toString(),
                      destinations: JSON.stringify(tripData.destinations),
                      // Pass custom itinerary data
                      itineraryItems: JSON.stringify(transformedItems),
                      itinerarySummary: JSON.stringify(summary),
                      apiResponse: JSON.stringify(response.data),
                    },
                  });
                } else {
                  throw new Error("Invalid API response format");
                }
              } catch (error) {
                console.error(
                  "[DestinationSelection] Error generating custom itinerary:",
                  error
                );

                let errorMessage = "Gagal membuat itinerary custom";

                if (error.message === "Failed to get station data") {
                  errorMessage = `Stasiun untuk kota "${tripData.city}" tidak ditemukan. Silakan pilih kota lain.`;
                } else if (error.response?.data?.message) {
                  errorMessage = error.response.data.message;
                } else if (error.message) {
                  errorMessage = error.message;
                }

                alert(errorMessage);
              } finally {
                setIsGeneratingItinerary(false);
              }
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
    gap: 16,
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.textBlack,
    lineHeight: 20,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.textBlack,
  },
  categoryBadge: {
    backgroundColor: theme.colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  categoryCount: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  destinationsList: {
    gap: 12,
  },
  loadMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    marginTop: 4,
  },
  loadMoreText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.primary,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    padding: 48,
    gap: 12,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textBlack,
    textAlign: "center",
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: theme.colors.textGray,
    textAlign: "center",
  },
  loadingContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 48,
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: theme.colors.textGray,
    textAlign: "center",
  },
  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 48,
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.error,
    textAlign: "center",
  },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    marginTop: 8,
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
