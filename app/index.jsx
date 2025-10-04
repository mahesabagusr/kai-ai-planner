import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomActionButton from "../components/BottomActionButton";
import Calendar from "../components/Calendar";
import CheckboxList from "../components/CheckboxList";
import CityListModal from "../components/CityListModal";
import FormDropdown from "../components/FormDropdown";
import GridForm from "../components/GridForm";
import HeaderNavigation from "../components/HeaderNavigation";
import TripRecomendationCard from "../components/TripRecomendationCard";
import { theme } from "../constants/theme";
import { getDestinationsCountByCityId } from "../services/destinationService";
import {
  getAIItineraryRecommendations,
  getItinerarySummary,
  transformItineraryResponse,
} from "../services/itineraryService";
import { getStationByCityId } from "../services/stationService";

// Destination types data
const DESTINATION_TYPES = [
  {
    label: "Semua",
    key: "ALL",
  },
  {
    icon: "location-outline",
    label: "Landmark",
    key: "LANDMARK",
  },
  {
    icon: "fast-food-outline",
    label: "Kuliner",
    key: "RESTAURANT",
  },
  {
    icon: "cart-outline",
    label: "Belanja",
    key: "SHOPPING",
  },
  { icon: "film-outline", label: "Hiburan", key: "ENTERTAINMENT" },
  {
    icon: "map-outline",
    label: "Alam",
    key: "NATURE",
    isWarning: true,
  },
  { icon: "book-outline", label: "Sejarah", key: "HISTORICAL" },
];

export default function Index() {
  const router = useRouter();
  const [includeHotel, setIncludeHotel] = React.useState(false);
  const [selectedCity, setSelectedCity] = React.useState(null);
  const [showCityModal, setShowCityModal] = React.useState(false);
  const [departureDate, setDepartureDate] = React.useState(null);
  const [returnDate, setReturnDate] = React.useState(null);
  const [showCalendar, setShowCalendar] = React.useState(false);
  const [budget, setBudget] = React.useState(null);
  const [peopleCount, setPeopleCount] = React.useState(null);
  const [showBudgetModal, setShowBudgetModal] = React.useState(false);
  const [showPeopleModal, setShowPeopleModal] = React.useState(false);
  const [tempBudget, setTempBudget] = React.useState("");
  const [tempPeople, setTempPeople] = React.useState("");
  const [isGeneratingItinerary, setIsGeneratingItinerary] =
    React.useState(false);
  const [stationId, setStationId] = React.useState(null);

  // Error states
  const [errors, setErrors] = React.useState({
    city: false,
    dates: false,
    budget: false,
    people: false,
    destinations: false,
  });

  const [checkedItems, setCheckedItems] = React.useState({
    ALL: false,
    LANDMARK: false,
    RESTAURANT: false,
    SHOPPING: false,
    ENTERTAINMENT: false,
    NATURE: false,
    HISTORICAL: false,
  });

  const handleCheckToggle = (key) => {
    if (key === "ALL") {
      const newValue = !checkedItems.ALL;
      setCheckedItems({
        ALL: newValue,
        LANDMARK: newValue,
        RESTAURANT: newValue,
        SHOPPING: newValue,
        ENTERTAINMENT: newValue,
        NATURE: newValue,
        HISTORICAL: newValue,
      });
      if (newValue) {
        setErrors((prev) => ({ ...prev, destinations: false }));
      }
    } else {
      const newCheckedItems = {
        ...checkedItems,
        [key]: !checkedItems[key],
      };

      const allOthersChecked = [
        "LANDMARK",
        "RESTAURANT",
        "SHOPPING",
        "NATURE",
        "HISTORICAL",
      ].every((k) => newCheckedItems[k]);

      setCheckedItems({
        ...newCheckedItems,
        ALL: allOthersChecked,
      });

      // Clear error when any checkbox is selected
      const anyChecked = Object.values(newCheckedItems).some((v) => v);
      if (anyChecked) {
        setErrors((prev) => ({ ...prev, destinations: false }));
      }
    }
  };

  const handleCitySelect = (city) => {
    setSelectedCity(city);
    setShowCityModal(false);
    setErrors((prev) => ({ ...prev, city: false }));
  };

  const handleDateRangeSelect = (dates) => {
    if (dates.startDate) {
      setDepartureDate(dates.startDate);
    }
    if (dates.endDate) {
      setReturnDate(dates.endDate);
    }
    setShowCalendar(false);
    if (dates.startDate && dates.endDate) {
      setErrors((prev) => ({ ...prev, dates: false }));
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agt",
      "Sep",
      "Okt",
      "Nov",
      "Des",
    ];
    return `${date.getDate()} ${months[date.getMonth()]}`;
  };

  const formatBudget = (value) => {
    if (!value) return null;
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  const formatPeople = (value) => {
    if (!value) return null;
    return `${value} orang`;
  };

  const handleBudgetConfirm = () => {
    const numericValue = parseInt(tempBudget.replace(/\D/g, ""), 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      setBudget(numericValue);
      setShowBudgetModal(false);
      setTempBudget("");
      // Clear error when budget is set
      setErrors((prev) => ({ ...prev, budget: false }));
    }
  };

  const handlePeopleConfirm = () => {
    const numericValue = parseInt(tempPeople, 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      setPeopleCount(numericValue);
      setShowPeopleModal(false);
      setTempPeople("");
      // Clear error when people count is set
      setErrors((prev) => ({ ...prev, people: false }));
    }
  };

  useEffect(() => {
    console.log("API_BASE_URL:", process.env.API_BASE_URL);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={theme.gradients.primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 250 }}
      />

      <SafeAreaView style={{ flex: 1 }}>
        <HeaderNavigation />
        <View style={styles.contentSection}>
          <ScrollView
            style={{ flex: 1, marginBottom: 60 }}
            contentContainerStyle={{ gap: 24 }}
            showsVerticalScrollIndicator={false}>
            {/*Section 1 */}
            <View style={{ gap: 8 }}>
              <Text style={{ fontWeight: "600", fontSize: 18, lineHeight: 28 }}>
                Rekomendasi Untukmu
              </Text>
              <View
                style={{
                  alignItems: "center",
                  flexDirection: "row",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  gap: 12,
                  borderColor: theme.colors.danger,
                  backgroundColor: theme.colors.dangerLight,
                  borderWidth: 1,
                  borderRadius: 12,
                }}>
                <Ionicons
                  name='alert-circle'
                  size={20}
                  color={theme.colors.danger}
                />
                <Text style={{ flex: 1, flexWrap: "wrap" }}>
                  Lengkapi data Minat Saya di pengaturan untuk hasil rekomendasi
                  terbaik.{" "}
                  <Text
                    style={{
                      color: theme.colors.primary,
                      fontWeight: "600",
                      textDecorationLine: "underline",
                    }}
                    onPress={() => {
                      console.log("Navigate to settings");
                    }}>
                    Klik di sini
                  </Text>
                </Text>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingRight: 16 }}>
                {[1, 2, 3].map((item) => (
                  <TripRecomendationCard
                    key={item}
                    city='Yogyakarta'
                    cityLabel='Yogyakarta'
                    category='Landmark'
                    people={2}
                    duration={3}
                    budget={1500000}
                    destinationsCount={5}
                    navigateToDetails={() => {
                      console.log("Navigate to details");
                    }}
                  />
                ))}
              </ScrollView>
            </View>
            {/* End of Section 1 */}

            {/* Start of Section 2 */}
            <View style={{ gap: 16, flexDirection: "col" }}>
              <Text style={{ fontWeight: "600", fontSize: 18, lineHeight: 28 }}>
                Buat Rencana Perjalanan
              </Text>
              <View>
                <FormDropdown
                  icon='location-outline'
                  placeholder='Tujuan Perjalanan'
                  value={selectedCity?.name}
                  onPress={() => setShowCityModal(true)}
                  hasError={errors.city}
                />

                {/* Grid Formfield */}
                <View style={{ gap: 12, marginTop: 12 }}>
                  {/* Row 1 - Date Selection */}
                  <GridForm
                    leftField={{
                      icon: "calendar-clear-outline",
                      placeholder: "Berangkat",
                      value: departureDate ? formatDate(departureDate) : null,
                      onPress: () => setShowCalendar(true),
                      hasError: errors.dates,
                    }}
                    rightField={{
                      icon: "calendar-clear-outline",
                      placeholder: "Pulang",
                      value: returnDate ? formatDate(returnDate) : null,
                      onPress: () => setShowCalendar(true),
                      hasError: errors.dates,
                    }}
                  />
                  {/* Row 2 - Budget & People */}
                  <GridForm
                    leftField={{
                      icon: "cash-outline",
                      placeholder: "Budget Kamu",
                      value: budget ? formatBudget(budget) : null,
                      onPress: () => setShowBudgetModal(true),
                      hasError: errors.budget,
                    }}
                    rightField={{
                      icon: "person-outline",
                      placeholder: "Jumlah Orang",
                      value: peopleCount ? formatPeople(peopleCount) : null,
                      onPress: () => setShowPeopleModal(true),
                      hasError: errors.people,
                    }}
                  />
                </View>
              </View>
            </View>
            {/* End of Section 2 */}

            {/* Start of Section 3 */}
            <View style={{ gap: 16 }}>
              {/* title */}
              <View style={{ gap: 4 }}>
                <Text
                  style={{ fontWeight: "600", fontSize: 18, lineHeight: 28 }}>
                  Pilih Tujuan Wisata
                </Text>
                <View
                  style={{
                    alignItems: "center",
                    flexDirection: "row",
                    gap: 2,
                  }}>
                  <Ionicons
                    name='alert-circle'
                    size={16}
                    color={theme.colors.warning}
                  />
                  <Text
                    style={{
                      flex: 1,
                      flexWrap: "wrap",
                      color: theme.colors.warning,
                      fontSize: 12,
                    }}>
                    Tempat mungkin tidak cocok untuk bayi & lansia.
                  </Text>
                </View>
              </View>
              <CheckboxList
                items={DESTINATION_TYPES}
                checkedItems={checkedItems}
                onToggle={handleCheckToggle}
                hasError={errors.destinations}
              />
            </View>
          </ScrollView>
        </View>

        {/* Bottom Action Button */}
        <BottomActionButton
          primaryButton={{
            label: isGeneratingItinerary ? "Membuat..." : "Buat Rencana",
            variant: "filled",
            disabled: isGeneratingItinerary,
            onPress: async () => {
              const newErrors = {
                city: false,
                dates: false,
                budget: false,
                people: false,
                destinations: false,
              };

              if (!selectedCity) {
                newErrors.city = true;
              }
              if (!departureDate || !returnDate) {
                newErrors.dates = true;
              }
              if (!budget) {
                newErrors.budget = true;
              }
              if (!peopleCount) {
                newErrors.people = true;
              }

              // Get selected destinations with both key (for API) and label (for display)
              const selectedDestinations = DESTINATION_TYPES.filter(
                (item) => checkedItems[item.key] && item.key !== "ALL"
              ).map((item) => ({
                key: item.key, // For API calls (LANDMARK, KULINER, etc.)
                name: item.label, // For display (Landmark, Kuliner, etc.)
              }));

              if (selectedDestinations.length === 0) {
                newErrors.destinations = true;
              }

              setErrors(newErrors);

              if (Object.values(newErrors).some((error) => error)) {
                alert("Mohon lengkapi semua data yang diperlukan");
                return;
              }

              // Call API here before navigation
              setIsGeneratingItinerary(true);

              try {
                // Step 1: Get station_id from city_id
                console.log(
                  "[Index] Fetching station for city_id:",
                  selectedCity.id || selectedCity.city_id
                );
                const stationResponse = await getStationByCityId(
                  selectedCity.id || selectedCity.city_id
                );

                if (!stationResponse.status || !stationResponse.data) {
                  throw new Error("Failed to get station data");
                }

                const stationId = stationResponse.data.station_id;
                setStationId(stationId);
                console.log("[Index] Got station_id:", stationId);

                // Step 2: Build natural language query
                const destinationNames = selectedDestinations
                  .map((dest) => dest.name)
                  .join(", ");

                // Calculate trip duration
                const start = new Date(departureDate);
                const end = new Date(returnDate);
                const days =
                  Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

                // Build query string
                let query = `${destinationNames}`;
                if (days > 1) {
                  query += ` for ${days} days`;
                }

                console.log(
                  "[Index] Fetching AI recommendations with params:",
                  {
                    stationId,
                    query,
                    budget,
                    peopleCount,
                  }
                );

                // Step 3: Get AI recommendations and destinations count in parallel
                const [response, destinationsCountResults] = await Promise.all([
                  getAIItineraryRecommendations({
                    stationId,
                    query,
                    budget,
                    peopleCount,
                  }),
                  Promise.all(
                    selectedDestinations.map((dest) =>
                      getDestinationsCountByCityId(
                        selectedCity.id || selectedCity.city_id,
                        dest.key
                      )
                    )
                  ),
                ]);

                if (response.status && response.data) {
                  // Transform API response
                  const transformedItems = transformItineraryResponse(response);
                  const summary = getItinerarySummary(response);

                  // Calculate total destinations count
                  const totalDestinationsCount =
                    destinationsCountResults.reduce(
                      (sum, result) => sum + (result.status ? result.count : 0),
                      0
                    );

                  console.log(
                    "[Index] Successfully loaded AI recommendations and destinations count:",
                    totalDestinationsCount
                  );

                  // Navigate with data
                  router.push({
                    pathname: "/itinerary",
                    params: {
                      city: selectedCity.name,
                      cityId: selectedCity.id || selectedCity.city_id,
                      departureDate: departureDate,
                      returnDate: returnDate,
                      budget: budget.toString(),
                      peopleCount: peopleCount.toString(),
                      destinations: JSON.stringify(selectedDestinations),
                      itineraryItems: JSON.stringify(transformedItems),
                      itinerarySummary: JSON.stringify(summary),
                      apiResponse: JSON.stringify(response.data),
                      availableDestinations: totalDestinationsCount.toString(),
                      stationId: stationId,
                    },
                  });
                } else {
                  throw new Error("Invalid API response format");
                }
              } catch (error) {
                console.error(
                  "[Index] Error fetching AI recommendations:",
                  error
                );

                let errorMessage = "Gagal membuat itinerary";

                if (error.message === "Failed to get station data") {
                  errorMessage = `Stasiun untuk kota "${selectedCity.name}" tidak ditemukan. Silakan pilih kota lain.`;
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

        {/* City Selection Modal */}
        <CityListModal
          visible={showCityModal}
          onClose={() => setShowCityModal(false)}
          onSelectCity={handleCitySelect}
          selectedCity={selectedCity}
        />

        {/* Date Range Calendar Modal */}
        <Calendar
          visible={showCalendar}
          onClose={() => setShowCalendar(false)}
          onSelectDate={handleDateRangeSelect}
          mode='range'
          title='Pilih Tanggal Perjalanan'
          initialDates={{
            startDate: departureDate,
            endDate: returnDate,
          }}
        />

        {/* Budget Input Modal */}
        <Modal
          visible={showBudgetModal}
          transparent
          animationType='fade'
          onRequestClose={() => setShowBudgetModal(false)}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalOverlay}>
            <Pressable
              style={styles.modalBackdrop}
              onPress={() => setShowBudgetModal(false)}
            />
            <View style={styles.inputModalContainer}>
              <Text style={styles.inputModalTitle}>Budget Perjalanan</Text>
              <Text style={styles.inputModalSubtitle}>
                Masukkan budget dalam Rupiah
              </Text>
              <TextInput
                style={styles.input}
                placeholder='Contoh: 5000000'
                placeholderTextColor={theme.colors.textGray}
                keyboardType='numeric'
                value={tempBudget}
                onChangeText={setTempBudget}
                autoFocus
              />
              <View style={styles.modalButtonContainer}>
                <Pressable
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => {
                    setShowBudgetModal(false);
                    setTempBudget("");
                  }}>
                  <Text style={styles.cancelButtonText}>Batal</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalButton, styles.confirmModalButton]}
                  onPress={handleBudgetConfirm}>
                  <Text style={styles.confirmModalButtonText}>Simpan</Text>
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        {/* People Count Input Modal */}
        <Modal
          visible={showPeopleModal}
          transparent
          animationType='fade'
          onRequestClose={() => setShowPeopleModal(false)}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.modalOverlay}>
            <Pressable
              style={styles.modalBackdrop}
              onPress={() => setShowPeopleModal(false)}
            />
            <View style={styles.inputModalContainer}>
              <Text style={styles.inputModalTitle}>Jumlah Orang</Text>
              <Text style={styles.inputModalSubtitle}>
                Berapa orang yang akan pergi?
              </Text>
              <TextInput
                style={styles.input}
                placeholder='Contoh: 4'
                placeholderTextColor={theme.colors.textGray}
                keyboardType='number-pad'
                value={tempPeople}
                onChangeText={setTempPeople}
                autoFocus
                maxLength={3}
              />
              <View style={styles.modalButtonContainer}>
                <Pressable
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => {
                    setShowPeopleModal(false);
                    setTempPeople("");
                  }}>
                  <Text style={styles.cancelButtonText}>Batal</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalButton, styles.confirmModalButton]}
                  onPress={handlePeopleConfirm}>
                  <Text style={styles.confirmModalButtonText}>Simpan</Text>
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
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
  },
  cardContainer: {
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: theme.colors.borderGray,
    borderRadius: 12,
    elevation: 2,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  inputModalContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 24,
    width: "85%",
    maxWidth: 400,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  inputModalTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.colors.textBlack,
    marginBottom: 8,
  },
  inputModalSubtitle: {
    fontSize: 14,
    color: theme.colors.textGray,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.borderGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: theme.colors.textBlack,
    marginBottom: 20,
  },
  modalButtonContainer: {
    flexDirection: "row",
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: theme.colors.borderGray,
  },
  cancelButtonText: {
    color: theme.colors.textGray,
    fontSize: 16,
    fontWeight: "600",
  },
  confirmModalButton: {
    backgroundColor: theme.colors.primary,
  },
  confirmModalButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
