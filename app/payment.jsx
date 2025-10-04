import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BottomActionButton from "../components/BottomActionButton";
import Calendar from "../components/Calendar";
import GridForm from "../components/GridForm";
import HeaderNavigation from "../components/HeaderNavigation";
import HotelCard from "../components/HotelCard";
import TripSummaryCard from "../components/TripSummaryCard";
import { theme } from "../constants/theme";

export default function Payment() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Parse trip data from params
  const tripData = {
    city: params.city || "Tidak ada kota",
    departureDate: params.departureDate || null,
    returnDate: params.returnDate || null,
    budget: params.budget ? parseInt(params.budget) : null,
    peopleCount: params.peopleCount ? parseInt(params.peopleCount) : null,
    destinations: params.destinations ? JSON.parse(params.destinations) : [],
    selectedHotels: params.selectedHotels
      ? JSON.parse(params.selectedHotels)
      : [],
  };

  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    React.useState(null);
  const [selectedHotelDetails, setSelectedHotelDetails] = React.useState(null);
  const [isLoadingHotel, setIsLoadingHotel] = React.useState(false);
  const [checkInDate, setCheckInDate] = React.useState(
    tripData.departureDate || null
  );
  const [checkOutDate, setCheckOutDate] = React.useState(
    tripData.returnDate || null
  );
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [errors, setErrors] = React.useState({
    checkIn: false,
    checkOut: false,
    paymentMethod: false,
  });

  const paymentMethods = [
    {
      id: "transfer",
      name: "Transfer Bank",
      icon: "card-outline",
      options: ["BCA", "Mandiri", "BNI", "BRI"],
    },
    {
      id: "ewallet",
      name: "E-Wallet",
      icon: "wallet-outline",
      options: ["GoPay", "OVO", "Dana", "ShopeePay"],
    },
    {
      id: "credit",
      name: "Kartu Kredit/Debit",
      icon: "card",
      options: ["Visa", "Mastercard", "JCB"],
    },
  ];

  const formatCurrency = (value) => {
    if (!value) return "Rp 0";
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "Pilih tanggal";
    const date = new Date(dateString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "Mei",
      "Jun",
      "Jul",
      "Agu",
      "Sep",
      "Okt",
      "Nov",
      "Des",
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  // Calculate number of nights
  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Handle date range selection from calendar
  const handleDateRangeSelect = (selectedRange) => {
    setCheckInDate(selectedRange.startDate);
    setCheckOutDate(selectedRange.endDate);
    setErrors((prev) => ({ ...prev, checkIn: false, checkOut: false }));
  };

  // Validation function
  const validateFields = () => {
    const newErrors = {
      checkIn: false,
      checkOut: false,
      paymentMethod: false,
    };

    // Validate check-in/check-out dates if hotel is selected
    if (tripData.selectedHotels && tripData.selectedHotels.length > 0) {
      if (!checkInDate) {
        newErrors.checkIn = true;
      }
      if (!checkOutDate) {
        newErrors.checkOut = true;
      }
    }

    // Validate payment method
    if (!selectedPaymentMethod) {
      newErrors.paymentMethod = true;
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  // Calculate total price (mock calculation)
  const calculateTotal = () => {
    const basePrice = tripData.budget || 0;
    const tax = basePrice * 0.11; // 11% tax
    const serviceFee = 50000;

    let hotelPrice = 0;
    if (tripData.selectedHotels.length > 0) {
      const hotelId = tripData.selectedHotels[0];
      if (tripData.selectedHotelsData[hotelId]) {
        const nights = calculateNights();
        hotelPrice =
          tripData.selectedHotelsData[hotelId].pricePerNight *
          nights *
          (tripData.peopleCount || 1);
      }
    }
    return {
      subtotal: basePrice,
      tax: tax,
      serviceFee: serviceFee,
      total: basePrice + tax + serviceFee,
    };
  };

  const pricing = calculateTotal();

  const handlePayment = () => {
    // Validate all fields
    if (!validateFields()) {
      alert("Mohon lengkapi semua field yang diperlukan");
      return;
    }

    // TODO: Process payment with API
    // const response = await processPayment({ tripData, paymentMethod: selectedPaymentMethod, checkInDate, checkOutDate });

    console.log("Processing payment with:", {
      paymentMethod: selectedPaymentMethod,
      checkInDate,
      checkOutDate,
    });
    alert("Pembayaran berhasil! (Mock)");

    // Navigate to success screen or back to home
    router.push("/");
  };

  useEffect(() => {
    // Fetch hotel details if a hotel is selected
    const fetchHotelDetails = async () => {
      if (tripData.selectedHotels && tripData.selectedHotels.length > 0) {
        setIsLoadingHotel(true);
        const hotelId = tripData.selectedHotels[0];

        try {
          setSelectedHotelDetails(tripData.selectedHotelsData[hotelId]);
          console.log(
            "Selected hotel details:",
            tripData.selectedHotelsData[hotelId]
          );
        } catch (error) {
          console.error("Error fetching hotel details:", error);
        } finally {
          setIsLoadingHotel(false);
        }
      }
    };

    fetchHotelDetails();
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
        {/* Header */}
        <HeaderNavigation
          buttonLeftType='back-button'
          title='Rencana Perjalanan'
          subtitle='Selesaikan rencana perjalananmu'
          buttonLeftPress={() => router.back()}
        />

        {/* Content */}
        <View style={styles.contentSection}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ gap: 24 }}
            showsVerticalScrollIndicator={false}>
            {/* Trip Summary Card */}
            <TripSummaryCard tripData={tripData} />

            {/* Selected Hotel */}
            {tripData.selectedHotels && tripData.selectedHotels.length > 0 && (
              <View style={styles.section}>
                <View style={{ gap: 4 }}>
                  <Text style={styles.sectionTitle}>Booking Hotel</Text>
                  <Text style={styles.sectionDescription}>
                    Booking tidak bisa melebihi durasi perjalanan.
                  </Text>
                </View>
                {isLoadingHotel ? (
                  <View style={styles.loadingCard}>
                    <Text style={styles.loadingText}>
                      Memuat detail hotel...
                    </Text>
                  </View>
                ) : selectedHotelDetails ? (
                  <HotelCard
                    name={selectedHotelDetails.name}
                    rating={selectedHotelDetails.rating}
                    location={selectedHotelDetails.location}
                    pricePerNight={selectedHotelDetails.pricePerNight}
                    facilities={selectedHotelDetails.facilities}
                    distance={selectedHotelDetails.distance}
                    city={tripData.city}
                    isSelected={true}
                    onPress={() => {}}
                  />
                ) : null}
              </View>
            )}
            {/* Hotel Stay Dates */}
            {tripData.selectedHotels && tripData.selectedHotels.length > 0 && (
              <View style={styles.section}>
                <GridForm
                  leftField={{
                    icon: "calendar-outline",
                    placeholder: "Check-in",
                    value: formatDate(checkInDate),
                    onPress: () => {
                      setShowDatePicker(true);
                      setErrors((prev) => ({ ...prev, checkIn: false }));
                    },
                    hasError: errors.checkIn,
                  }}
                  rightField={{
                    icon: "calendar-outline",
                    placeholder: "Check-out",
                    value: formatDate(checkOutDate),
                    onPress: () => {
                      setShowDatePicker(true);
                      setErrors((prev) => ({ ...prev, checkOut: false }));
                    },
                    hasError: errors.checkOut,
                  }}
                />
                {checkInDate && checkOutDate && (
                  <Text style={styles.nightsText}>
                    {calculateNights()} malam menginap
                  </Text>
                )}
              </View>
            )}

            {/* Additional Transportation */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tiket Transportasi</Text>
              <Text style={styles.sectionDescription}>
                (Fitur ini akan datang)
              </Text>
            </View>

            {/* Price Summary */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ringkasan Harga</Text>
              <View style={styles.priceCard}>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Subtotal</Text>
                  <Text style={styles.priceValue}>
                    {formatCurrency(pricing.subtotal)}
                  </Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Pajak (11%)</Text>
                  <Text style={styles.priceValue}>
                    {formatCurrency(pricing.tax)}
                  </Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Biaya Layanan</Text>
                  <Text style={styles.priceValue}>
                    {formatCurrency(pricing.serviceFee)}
                  </Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.priceRow}>
                  <Text style={styles.totalLabel}>Total Pembayaran</Text>
                  <Text style={styles.totalValue}>
                    {formatCurrency(pricing.total)}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>

        {/* Bottom Actions */}
        <BottomActionButton
          primaryButton={{
            label: "Bayar Sekarang",
            variant: "filled",
            onPress: handlePayment,
          }}
        />

        {/* Date Picker Modal */}
        <Calendar
          visible={showDatePicker}
          onClose={() => setShowDatePicker(false)}
          onSelectDate={handleDateRangeSelect}
          mode='range'
          title='Pilih Tanggal Menginap'
          initialDates={{
            startDate: checkInDate,
            endDate: checkOutDate,
          }}
          minDate={tripData.departureDate}
          maxDate={tripData.returnDate}
          startLabel='Check-in'
          endLabel='Check-out'
          durationLabel='malam menginap'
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
    paddingBottom: 80,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  sectionDescription: {
    fontSize: 14,
    color: theme.colors.textGray,
  },
  nightsText: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.primary,
    textAlign: "right",
    marginTop: 4,
  },
  priceCard: {
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceLabel: {
    fontSize: 14,
    color: theme.colors.textGray,
  },
  priceValue: {
    fontSize: 14,
    fontWeight: "500",
    color: theme.colors.textBlack,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginVertical: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  loadingCard: {
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
  },
  loadingText: {
    fontSize: 14,
    color: theme.colors.textGray,
  },
  paymentMethodList: {
    gap: 12,
  },
  paymentMethodCard: {
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
  paymentMethodCardSelected: {
    borderColor: theme.colors.primary,
    backgroundColor: "#F0FFFE",
  },
  paymentMethodHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  paymentMethodLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  paymentMethodNameSelected: {
    color: theme.colors.primary,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
  },
  radioButtonSelected: {
    borderColor: theme.colors.primary,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.primary,
  },
  paymentOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  paymentOption: {
    fontSize: 12,
    color: theme.colors.textGray,
    backgroundColor: "#fff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
});
