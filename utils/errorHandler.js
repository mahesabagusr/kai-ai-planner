/**
 * Error Handler Utility
 * Centralized error handling for API calls
 */

/**
 * Handle API errors
 * @param {Error} error - Error object
 * @returns {Object} Formatted error object
 */
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return {
      message: error.response.data?.message || "Terjadi kesalahan pada server",
      status: error.response.status,
      data: error.response.data,
    };
  } else if (error.request) {
    // Request made but no response received
    return {
      message:
        "Tidak dapat terhubung ke server. Periksa koneksi internet Anda.",
      status: null,
      data: null,
    };
  } else {
    // Something else happened
    return {
      message: error.message || "Terjadi kesalahan yang tidak diketahui",
      status: null,
      data: null,
    };
  }
};

/**
 * Show user-friendly error message
 * @param {Error} error - Error object
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  const handledError = handleApiError(error);

  switch (handledError.status) {
    case 400:
      return "Data yang Anda masukkan tidak valid";
    case 401:
      return "Sesi Anda telah berakhir. Silakan login kembali";
    case 403:
      return "Anda tidak memiliki akses untuk melakukan tindakan ini";
    case 404:
      return "Data yang Anda cari tidak ditemukan";
    case 500:
      return "Terjadi kesalahan pada server. Silakan coba lagi nanti";
    default:
      return handledError.message;
  }
};

/**
 * Log error for debugging
 * @param {string} context - Context where error occurred
 * @param {Error} error - Error object
 */
export const logError = (context, error) => {
  const handledError = handleApiError(error);
  console.error(`[Error in ${context}]`, {
    message: handledError.message,
    status: handledError.status,
    data: handledError.data,
    timestamp: new Date().toISOString(),
  });
};
