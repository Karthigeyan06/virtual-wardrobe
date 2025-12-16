import { useEffect, useState } from "react";
import { supabase } from "../App";

/**
 * OutfitHistory Component
 * Displays saved outfits with ability to delete or re-use them
 */
export default function OutfitHistory() {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOutfit, setExpandedOutfit] = useState(null);

  // Fetch outfits from Supabase
  useEffect(() => {
    const fetchOutfits = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("outfits")
          .select(
            `
            *,
            shirt:shirt_id(id, image_url, color, pattern),
            pant:pant_id(id, image_url, color, pattern),
            shoe:shoe_id(id, image_url, color, pattern)
          `
          )
          .order("created_at", { ascending: false });

        if (error) throw error;
        setOutfits(data || []);
      } catch (error) {
        console.error("Error fetching outfits:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOutfits();
  }, []);

  // Delete outfit
  const handleDeleteOutfit = async (outfitId) => {
    if (!window.confirm("Are you sure you want to delete this outfit?")) return;

    try {
      const { error } = await supabase.from("outfits").delete().eq("id", outfitId);
      if (error) throw error;

      setOutfits((prev) => prev.filter((o) => o.id !== outfitId));
      alert("Outfit deleted successfully");
    } catch (error) {
      console.error("Error deleting outfit:", error);
      alert("Failed to delete outfit");
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin text-4xl mb-2">⏳</div>
        <p className="text-gray-600">Loading your outfit history...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">📸 Outfit History</h2>
        <p className="text-gray-600 mb-6">
          View and manage all your saved outfits
        </p>

        {outfits.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-5xl mb-3">📭</div>
            <p className="text-gray-600 text-lg font-medium">No saved outfits yet</p>
            <p className="text-gray-500 mt-2">
              Go to "Build Outfit" tab to create and save your first outfit!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outfits.map((outfit) => (
              <div
                key={outfit.id}
                className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-md hover:shadow-lg transition border border-purple-200 overflow-hidden"
              >
                {/* Outfit Preview Grid */}
                <div className="grid grid-cols-3 gap-1 bg-gray-200 p-2">
                  {outfit.shirt && (
                    <img
                      src={outfit.shirt.image_url}
                      alt="shirt"
                      className="w-full h-24 object-cover rounded"
                    />
                  )}
                  {outfit.pant && (
                    <img
                      src={outfit.pant.image_url}
                      alt="pant"
                      className="w-full h-24 object-cover rounded"
                    />
                  )}
                  {outfit.shoe && (
                    <img
                      src={outfit.shoe.image_url}
                      alt="shoe"
                      className="w-full h-24 object-cover rounded"
                    />
                  )}
                </div>

                {/* Outfit Details */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 text-lg">{outfit.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Saved {formatDate(outfit.created_at)}
                  </p>

                  {/* Expandable Details */}
                  <button
                    onClick={() =>
                      setExpandedOutfit(expandedOutfit === outfit.id ? null : outfit.id)
                    }
                    className="mt-3 text-sm text-purple-600 hover:text-purple-800 font-medium"
                  >
                    {expandedOutfit === outfit.id ? "▼ Hide details" : "▶ Show details"}
                  </button>

                  {expandedOutfit === outfit.id && (
                    <div className="mt-3 pt-3 border-t border-purple-200 space-y-2 text-sm">
                      {outfit.shirt && (
                        <p className="text-gray-700">
                          <span className="font-medium">👕 Shirt:</span>{" "}
                          {outfit.shirt.color} • {outfit.shirt.pattern}
                        </p>
                      )}
                      {outfit.pant && (
                        <p className="text-gray-700">
                          <span className="font-medium">👖 Pants:</span>{" "}
                          {outfit.pant.color} • {outfit.pant.pattern}
                        </p>
                      )}
                      {outfit.shoe && (
                        <p className="text-gray-700">
                          <span className="font-medium">👟 Shoes:</span>{" "}
                          {outfit.shoe.color} • {outfit.shoe.pattern}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteOutfit(outfit.id)}
                    className="mt-4 w-full px-3 py-2 bg-red-100 text-red-600 hover:bg-red-200 font-medium text-sm rounded-lg transition"
                  >
                    🗑️ Delete Outfit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stats Section */}
      {outfits.length > 0 && (
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-3">📊 Your Wardrobe Stats</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold">{outfits.length}</p>
              <p className="text-purple-100">Saved Outfits</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">
                {[
                  ...new Set(
                    outfits
                      .filter((o) => o.shirt)
                      .map((o) => o.shirt.id)
                  ),
                ].length}
              </p>
              <p className="text-purple-100">Unique Shirts</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">
                {[
                  ...new Set(
                    outfits
                      .filter((o) => o.pant)
                      .map((o) => o.pant.id)
                  ),
                ].length}
              </p>
              <p className="text-purple-100">Unique Pants</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">
                {[
                  ...new Set(
                    outfits
                      .filter((o) => o.shoe)
                      .map((o) => o.shoe.id)
                  ),
                ].length}
              </p>
              <p className="text-purple-100">Unique Shoes</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
