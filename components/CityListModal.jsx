import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { theme } from "../constants/theme";
import { getCities } from "../services/cityService";

const { height } = Dimensions.get("window");

const CityListModal = ({ visible, onClose, onSelectCity, selectedCity }) => {
  const [slideAnim] = useState(new Animated.Value(height));
  const panY = useRef(new Animated.Value(0)).current;
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch cities from API
  useEffect(() => {
    const fetchCities = async () => {
      if (!visible) return;

      setLoading(true);
      setError(null);

      try {
        console.log("[CityListModal] Fetching cities from API...");
        const response = await getCities();
        console.log("[CityListModal] API Response:", response);

        if (response.status && response.data) {
          const transformedCities = response.data.map((city) => ({
            id: city.city_id,
            name: city.name,
            city_id: city.city_id,
            created_at: city.created_at,
            updated_at: city.updated_at,
          }));
          console.log(
            "[CityListModal] Successfully loaded cities:",
            transformedCities.length
          );
          setCities(transformedCities);
        }
      } catch (err) {
        console.error("[CityListModal] Error fetching cities:", err);
        console.error("[CityListModal] Error details:", {
          message: err.message,
          code: err.code,
          response: err.response?.data,
        });

        // More specific error messages
        let errorMessage = "Gagal memuat daftar kota. ";
        if (err.code === "ERR_NETWORK" || err.message === "Network Error") {
          errorMessage +=
            "Periksa koneksi internet atau server tidak tersedia.";
        } else if (err.response?.status === 404) {
          errorMessage +=
            "Endpoint /cities tidak ditemukan di server. Menggunakan data lokal.";
        } else if (err.response) {
          errorMessage += `Server error: ${err.response.status}`;
        } else {
          errorMessage += "Silakan coba lagi.";
        }

        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchCities();
  }, [visible]);

  React.useEffect(() => {
    if (visible) {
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
  }, [visible]);

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      // Only respond to vertical swipes down
      return (
        gestureState.dy > 0 &&
        Math.abs(gestureState.dy) > Math.abs(gestureState.dx)
      );
    },
    onPanResponderMove: (evt, gestureState) => {
      // Only allow downward movement
      if (gestureState.dy > 0) {
        panY.setValue(gestureState.dy);
      }
    },
    onPanResponderRelease: (evt, gestureState) => {
      // If swipe down distance is more than 100px or velocity is high, close modal
      if (gestureState.dy > 100 || gestureState.vy > 0.5) {
        closeModal();
      } else {
        // Reset to original position
        Animated.spring(panY, {
          toValue: 0,
          useNativeDriver: true,
        }).start();
      }
    },
  });

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(panY, {
        toValue: height,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      panY.setValue(0); // Reset panY for next time
      onClose();
    });
  };

  const handleSelectCity = (city) => {
    onSelectCity(city);
    onClose();
  };

  const renderCityItem = ({ item }) => {
    const isSelected =
      selectedCity?.id === item.id || selectedCity?.name === item.name;

    return (
      <TouchableOpacity
        style={[styles.cityItem, isSelected && styles.selectedCityItem]}
        onPress={() => handleSelectCity(item)}
        activeOpacity={0.7}>
        <View style={styles.cityInfo}>
          <Text style={styles.cityName}>{item.name}</Text>
          {item.country && (
            <Text style={styles.countryName}>{item.country}</Text>
          )}
        </View>
        {isSelected && (
          <Ionicons
            name='checkmark'
            size={20}
            color={theme.colors.primary}
          />
        )}
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name='location-outline'
        size={48}
        color={theme.colors.textGray}
      />
      <Text style={styles.emptyText}>Tidak ada kota tersedia</Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator
        size='large'
        color={theme.colors.primary}
      />
      <Text style={styles.loadingText}>Memuat daftar kota...</Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Ionicons
        name='alert-circle-outline'
        size={48}
        color='#FF6B6B'
      />
      <Text style={styles.errorText}>{error}</Text>
      <Pressable
        style={styles.retryButton}
        onPress={() => {
          setError(null);
          setCities([]);
        }}>
        <Text style={styles.retryButtonText}>Coba Lagi</Text>
      </Pressable>
    </View>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType='fade'
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={closeModal}
        />
        <Animated.View
          style={[
            styles.modalContainer,
            {
              transform: [{ translateY: Animated.add(slideAnim, panY) }],
            },
          ]}
          {...panResponder.panHandlers}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>Pilih Tujuan Perjalanan</Text>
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
          {loading ? (
            renderLoadingState()
          ) : error ? (
            renderErrorState()
          ) : (
            <FlatList
              data={cities}
              renderItem={renderCityItem}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={renderEmptyState}
            />
          )}
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    zIndex: 9999,
    elevation: 9999,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 9998,
    elevation: 9998,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.7,
    paddingTop: 10,
    zIndex: 10000,
    elevation: 10000,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: theme.colors.borderGray,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.textBlack,
  },
  closeButton: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  cityItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderGray,
  },
  selectedCityItem: {
    backgroundColor: "#F0F9FF",
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.textBlack,
    marginBottom: 2,
  },
  countryName: {
    fontSize: 14,
    color: theme.colors.textGray,
  },
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: theme.colors.textGray,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textGray,
    textAlign: "center",
  },
  errorContainer: {
    padding: 40,
    alignItems: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 16,
    color: theme.colors.textGray,
    textAlign: "center",
  },
  retryButton: {
    marginTop: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.white,
  },
});

export default CityListModal;
