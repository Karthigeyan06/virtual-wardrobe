import { useState } from "react";
import { supabase } from "../App";
import ItemUploader from "./ItemUploader";
import ItemCard from "./ItemCard";

/**
 * ItemsTab Component
 * Displays wardrobe items organized by category (Shirt, Pant, Shoe)
 * with filtering by color and pattern
 */
export default function ItemsTab({ items, onItemAdded }) {
  const [activeCategory, setActiveCategory] = useState("shirt");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedPattern, setSelectedPattern] = useState("");

  // Filter items by category and selected filters
  const filteredItems = items.filter((item) => {
    const categoryMatch = item.type.toLowerCase() === activeCategory.toLowerCase();
    const colorMatch =
      !selectedColor || item.color?.toLowerCase().includes(selectedColor.toLowerCase());
    const patternMatch =
      !selectedPattern || item.pattern?.toLowerCase() === selectedPattern.toLowerCase();
    return categoryMatch && colorMatch && patternMatch;
  });

  // Get unique colors and patterns for filter dropdowns
  const colors = [...new Set(items.map((i) => i.color).filter(Boolean))];
  const patterns = [...new Set(items.map((i) => i.pattern).filter(Boolean))];

  // Handle marking/unmarking favorite
  const handleToggleFavorite = async (itemId, currentFavorite) => {
    try {
      const { error } = await supabase
        .from("items")
        .update({ is_favorite: !currentFavorite })
        .eq("id", itemId);
      if (error) throw error;
      onItemAdded(); // Refresh items
    } catch (error) {
      console.error("Error updating favorite:", error);
      alert("Failed to update favorite status");
    }
  };

  // Handle deleting an item
  const handleDeleteItem = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const { error } = await supabase.from("items").delete().eq("id", itemId);
      if (error) throw error;
      onItemAdded(); // Refresh items
    } catch (error) {
      console.error("Error deleting item:", error);
      alert("Failed to delete item");
    }
  };

  return (
    <div className="space-y-6">
      {/* Item Uploader */}
      <ItemUploader onItemAdded={onItemAdded} />

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap">
        {["shirt", "pant", "shoe"].map((category) => (
          <button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setSelectedColor("");
              setSelectedPattern("");
            }}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeCategory === category
                ? "bg-purple-600 text-white shadow-lg"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            {category === "shirt" && "👕 Shirts"}
            {category === "pant" && "👖 Pants"}
            {category === "shoe" && "👟 Shoes"}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Color
            </label>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">All Colors</option>
              {colors.map((color) => (
                <option key={color} value={color}>
                  {color}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Pattern
            </label>
            <select
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="">All Patterns</option>
              {patterns.map((pattern) => (
                <option key={pattern} value={pattern}>
                  {pattern}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}s
          {filteredItems.length > 0 && ` (${filteredItems.length})`}
        </h2>
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">
              No {activeCategory}s found. Try different filters or add new items!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onToggleFavorite={() =>
                  handleToggleFavorite(item.id, item.is_favorite || false)
                }
                onDelete={() => handleDeleteItem(item.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
