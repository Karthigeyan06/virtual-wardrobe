/**
 * Utility functions for the Virtual Wardrobe app
 */

/**
 * Format a date string into a readable format
 * @param {string} dateString - ISO date string
 * @returns {string} Formatted date
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Get unique values from an array of objects
 * @param {Array} array - Array of objects
 * @param {string} key - Property key to extract
 * @returns {Array} Array of unique values
 */
export const getUniqueValues = (array, key) => {
  return [...new Set(array.map((item) => item[key]).filter(Boolean))];
};

/**
 * Filter items by multiple criteria
 * @param {Array} items - Array of items to filter
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered items
 */
export const filterItems = (items, filters = {}) => {
  return items.filter((item) => {
    if (filters.type && item.type !== filters.type) return false;
    if (filters.color && !item.color?.toLowerCase().includes(filters.color.toLowerCase()))
      return false;
    if (filters.pattern && item.pattern !== filters.pattern) return false;
    if (filters.isFavorite && !item.is_favorite) return false;
    return true;
  });
};

/**
 * Generate a unique filename for storage
 * @param {File} file - File object
 * @returns {string} Unique filename
 */
export const generateUniqueFilename = (file) => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(7);
  const extension = file.name.split(".").pop();
  return `${timestamp}_${random}.${extension}`;
};

/**
 * Validate image file
 * @param {File} file - File object
 * @returns {Object} Validation result {isValid, error}
 */
export const validateImageFile = (file) => {
  const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!validTypes.includes(file.type)) {
    return {
      isValid: false,
      error: "Only JPEG, PNG, WebP, and GIF images are supported",
    };
  }

  if (file.size > maxSize) {
    return {
      isValid: false,
      error: "Image size must be less than 5MB",
    };
  }

  return { isValid: true, error: null };
};

/**
 * Get color from hex or name
 * @param {string} color - Color name or hex
 * @returns {string} RGB or color name
 */
export const getColorStyle = (color) => {
  const colorMap = {
    red: "#EF4444",
    blue: "#3B82F6",
    green: "#10B981",
    yellow: "#FBBF24",
    purple: "#A855F7",
    pink: "#EC4899",
    white: "#F3F4F6",
    black: "#1F2937",
    gray: "#6B7280",
  };

  return colorMap[color?.toLowerCase()] || color;
};
