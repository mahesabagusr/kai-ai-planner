import { API_TIMEOUT, API_URL } from "@env";
import axios from "axios";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: parseInt(API_TIMEOUT) || 10000, // Default to 10 seconds
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true", // Skip ngrok browser warning
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    // Add authentication token if available
    // const token = await AsyncStorage.getItem('auth_token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    const fullUrl = `${config.baseURL}${config.url}`;
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    console.log(`[API Request] Full URL: ${fullUrl}`);
    return config;
  },
  (error) => {
    console.error("[API Request Error]", error);
    console.error("[API Request Error] Request details:", {
      url: error.config?.url,
      method: error.config?.method,
      baseURL: error.config?.baseURL,
    });
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(
      `[API Response] ${response.config.method?.toUpperCase()} ${
        response.config.url
      } - Status: ${response.status}`
    );
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response) {
      const { status } = error.response;

      switch (status) {
        case 401:
          // Unauthorized - Clear token and redirect to login
          console.error("[API Error] Unauthorized - 401");
          // await AsyncStorage.removeItem('auth_token');
          // Handle logout or redirect to login
          break;

        case 403:
          console.error("[API Error] Forbidden - 403");
          break;

        case 404:
          console.error("[API Error] Not Found - 404");
          break;

        case 500:
          console.error("[API Error] Internal Server Error - 500");
          break;

        default:
          console.error(`[API Error] Status ${status}`);
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error("[API Error] No response received");
      console.error("[API Error] Request details:", {
        url: error.config?.url,
        method: error.config?.method,
        baseURL: error.config?.baseURL,
      });
    } else {
      // Something happened in setting up the request
      console.error("[API Error] Request setup error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
