import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../constants/theme";

const { height } = Dimensions.get("window");

const CalendarComponent = ({
  visible,
  onClose,
  onSelectDate,
  mode = "single", // "single" or "range"
  title = "Pilih Tanggal",
  initialDates,
  minDate, // Optional: minimum selectable date
  maxDate, // Optional: maximum selectable date
  startLabel = "Berangkat", // Customizable start date label (e.g., "Check-in", "Berangkat")
  endLabel = "Pulang", // Customizable end date label (e.g., "Check-out", "Pulang")
  durationLabel = "hari perjalanan", // Customizable duration label (e.g., "malam menginap", "hari perjalanan")
}) => {
  const [slideAnim] = useState(new Animated.Value(height));
  const [selectedDates, setSelectedDates] = useState({});
  const [startDate, setStartDate] = useState(initialDates?.startDate || null);
  const [endDate, setEndDate] = useState(initialDates?.endDate || null);

  React.useEffect(() => {
    if (visible) {
      // Initialize dates from props if provided
      if (initialDates?.startDate) {
        setStartDate(initialDates.startDate);
      }
      if (initialDates?.endDate) {
        setEndDate(initialDates.endDate);
      }

      // Build marked dates if both dates exist
      if (initialDates?.startDate && initialDates?.endDate) {
        const marked = getDateRange(
          initialDates.startDate,
          initialDates.endDate
        );
        setSelectedDates(marked);
      } else if (initialDates?.startDate) {
        setSelectedDates({
          [initialDates.startDate]: {
            startingDay: true,
            color: theme.colors.primary,
            textColor: "white",
          },
        });
      }

      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 65,
        friction: 11,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, initialDates]);

  const onDayPress = (day) => {
    if (mode === "single") {
      const newMarkedDates = {
        [day.dateString]: {
          selected: true,
          selectedColor: theme.colors.primary,
        },
      };
      setSelectedDates(newMarkedDates);
      onSelectDate({
        dateString: day.dateString,
        timestamp: day.timestamp,
      });
      closeModal();
    } else {
      // Range mode logic
      if (!startDate || (startDate && endDate)) {
        // Start new selection
        setStartDate(day.dateString);
        setEndDate(null);
        setSelectedDates({
          [day.dateString]: {
            startingDay: true,
            color: theme.colors.primary,
            textColor: "white",
          },
        });
      } else {
        // Select end date and create range
        const start = new Date(startDate);
        const end = new Date(day.dateString);

        if (end < start) {
          // If end date is before start date, swap them
          setStartDate(day.dateString);
          setEndDate(startDate);
          setSelectedDates({
            [day.dateString]: {
              startingDay: true,
              color: theme.colors.primary,
              textColor: "white",
            },
          });
        } else {
          setEndDate(day.dateString);
          const range = getDateRange(startDate, day.dateString);
          let newMarkedDates = {};

          range.forEach((date, index) => {
            if (index === 0) {
              newMarkedDates[date] = {
                startingDay: true,
                color: theme.colors.primary,
                textColor: "white",
              };
            } else if (index === range.length - 1) {
              newMarkedDates[date] = {
                endingDay: true,
                color: theme.colors.primary,
                textColor: "white",
              };
            } else {
              newMarkedDates[date] = {
                color: theme.colors.primaryLight || "#E6F4FF",
                textColor: theme.colors.primary,
              };
            }
          });

          setSelectedDates(newMarkedDates);
          // Don't auto-call onSelectDate, wait for user to click Konfirmasi button
        }
      }
    }
  };

  const getDateRange = (start, end) => {
    const range = [];
    const current = new Date(start);
    const last = new Date(end);

    while (current <= last) {
      range.push(current.toISOString().split("T")[0]);
      current.setDate(current.getDate() + 1);
    }
    return range;
  };

  const getDateDuration = () => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    // For hotel stays (malam menginap), don't add 1
    // For trip duration (hari perjalanan), add 1
    const diffDays = durationLabel.includes("malam")
      ? Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      : Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const formatDisplayDate = (dateString) => {
    if (!dateString) return "";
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

  const handleReset = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedDates({});
  };

  const handleConfirm = () => {
    if (startDate && endDate) {
      const range = getDateRange(startDate, endDate);
      onSelectDate({
        startDate: startDate,
        endDate: endDate,
        range: range,
      });
      closeModal();
    }
  };

  const closeModal = () => {
    Animated.timing(slideAnim, {
      toValue: height,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      onClose();
      // Reset state
      setSelectedDates({});
      setStartDate(null);
      setEndDate(null);
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={closeModal}>
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={closeModal}
        />
        <Animated.View
          style={[
            styles.modalContainer,
            { transform: [{ translateY: slideAnim }] },
          ]}>
          <SafeAreaView style={styles.container}>
            {/* Handle */}
            <View style={styles.handle} />

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>{title}</Text>
              <Pressable
                onPress={closeModal}
                style={styles.closeButton}>
                <Ionicons
                  name='close'
                  size={24}
                  color={theme.colors.textBlack}
                />
              </Pressable>
            </View>

            {/* Info Text for Range Mode */}
            {mode === "range" && (
              <View style={styles.infoContainer}>
                {!startDate && (
                  <Text style={styles.infoText}>
                    📅 Pilih tanggal {startLabel.toLowerCase()}
                  </Text>
                )}
                {startDate && !endDate && (
                  <Text style={styles.infoText}>
                    📅 {startLabel}: {formatDisplayDate(startDate)} • Pilih
                    tanggal {endLabel.toLowerCase()}
                  </Text>
                )}
                {startDate && endDate && (
                  <Text style={styles.infoText}>
                    {formatDisplayDate(startDate)} -{" "}
                    {formatDisplayDate(endDate)} • {getDateDuration()}{" "}
                    {durationLabel}
                  </Text>
                )}
              </View>
            )}

            {/* Calendar */}
            <View style={styles.calendarContainer}>
              <Calendar
                onDayPress={onDayPress}
                markingType={mode === "range" ? "period" : "simple"}
                markedDates={selectedDates}
                theme={{
                  selectedDayBackgroundColor: theme.colors.primary,
                  selectedDayTextColor: "#ffffff",
                  todayTextColor: theme.colors.primary,
                  dayTextColor: theme.colors.textBlack,
                  textDisabledColor: theme.colors.textGray,
                  arrowColor: theme.colors.primary,
                  monthTextColor: theme.colors.textBlack,
                  indicatorColor: theme.colors.primary,
                  textDayFontWeight: "500",
                  textMonthFontWeight: "600",
                  textDayHeaderFontWeight: "500",
                }}
                minDate={minDate || new Date().toISOString().split("T")[0]}
                maxDate={maxDate}
              />
            </View>

            {/* Action Buttons for Range Mode */}
            {mode === "range" && (startDate || endDate) && (
              <View style={styles.actionButtons}>
                <Pressable
                  style={[styles.button, styles.resetButton]}
                  onPress={handleReset}>
                  <Text style={styles.resetButtonText}>Reset</Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.button,
                    styles.confirmButton,
                    !(startDate && endDate) && styles.disabledButton,
                  ]}
                  onPress={handleConfirm}
                  disabled={!(startDate && endDate)}>
                  <Text style={styles.confirmButtonText}>Konfirmasi</Text>
                </Pressable>
              </View>
            )}
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 1,
  },
  modalContainer: {
    backgroundColor: theme.colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: height * 0.8,
    zIndex: 10,
    elevation: 10,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: theme.colors.borderGray,
    borderRadius: 2,
    alignSelf: "center",
    marginVertical: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  closeButton: {
    padding: 4,
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "#F8F9FA",
    marginHorizontal: 20,
    borderRadius: 8,
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: theme.colors.primary,
    textAlign: "center",
    fontWeight: "500",
  },
  calendarContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  actionButtons: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderGray,
    gap: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  resetButton: {
    backgroundColor: theme.colors.borderGray,
  },
  resetButtonText: {
    color: theme.colors.textGray,
    fontSize: 16,
    fontWeight: "600",
  },
  confirmButton: {
    backgroundColor: theme.colors.primary,
  },
  disabledButton: {
    backgroundColor: theme.colors.borderGray,
    opacity: 0.5,
  },
  confirmButtonText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CalendarComponent;
