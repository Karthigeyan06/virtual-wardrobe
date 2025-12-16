import { useState } from "react";
import { supabase } from "../App";
import OutfitCanvas from "./OutfitCanvas";

/**
 * OutfitBuilder Component
 * Allows users to drag and drop items to create an outfit, then save it
 */
export default function OutfitBuilder({ items }) {
  const [selectedOutfit, setSelectedOutfit] = useState({
    shirt: null,
    pant: null,
    shoe: null,
  });
  const [outfitName, setOutfitName] = useState("");
  const [saving, setSaving] = useState(false);

  // Group items by type for easier access
  const shirts = items.filter((i) => i.type === "shirt");
  const pants = items.filter((i) => i.type === "pant");
  const shoes = items.filter((i) => i.type === "shoe");

  // Handle drag start
  const handleDragStart = (e, item) => {
    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setData("item", JSON.stringify(item));
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  // Handle drop
  const handleDrop = (e, slotType) => {
    e.preventDefault();
    const item = JSON.parse(e.dataTransfer.getData("item"));

    if (item.type === slotType) {
      setSelectedOutfit((prev) => ({
        ...prev,
        [slotType]: item,
      }));
    }
  };

  // Clear a slot
  const clearSlot = (slotType) => {
    setSelectedOutfit((prev) => ({
      ...prev,
      [slotType]: null,
    }));
  };

  // Save outfit to Supabase
  const handleSaveOutfit = async () => {
    if (!selectedOutfit.shirt || !selectedOutfit.pant || !selectedOutfit.shoe) {
      alert("Please select a shirt, pant, and shoes for your outfit");
      return;
    }

    if (!outfitName.trim()) {
      alert("Please enter a name for your outfit");
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.from("outfits").insert({
        name: outfitName.trim(),
        shirt_id: selectedOutfit.shirt.id,
        pant_id: selectedOutfit.pant.id,
        shoe_id: selectedOutfit.shoe.id,
      });

      if (error) throw error;

      alert("Outfit saved successfully!");
      setOutfitName("");
      setSelectedOutfit({ shirt: null, pant: null, shoe: null });
    } catch (error) {
      console.error("Error saving outfit:", error);
      alert("Failed to save outfit");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🎨 Build Your Outfit</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Item Selection Panels */}
          <div className="space-y-4">
            {/* Shirts */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">👕 Shirts</h3>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 max-h-96 overflow-y-auto space-y-2">
                {shirts.length === 0 ? (
                  <p className="text-gray-500 text-sm">No shirts added yet</p>
                ) : (
                  shirts.map((shirt) => (
                    <div
                      key={shirt.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, shirt)}
                      className="bg-white p-2 rounded cursor-move hover:shadow-md transition border border-gray-200"
                    >
                      <img
                        src={shirt.image_url}
                        alt={shirt.color}
                        className="w-full h-20 object-cover rounded mb-1"
                      />
                      <p className="text-xs text-gray-600">
                        {shirt.color} • {shirt.pattern}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Pants */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">👖 Pants</h3>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 max-h-96 overflow-y-auto space-y-2">
                {pants.length === 0 ? (
                  <p className="text-gray-500 text-sm">No pants added yet</p>
                ) : (
                  pants.map((pant) => (
                    <div
                      key={pant.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, pant)}
                      className="bg-white p-2 rounded cursor-move hover:shadow-md transition border border-gray-200"
                    >
                      <img
                        src={pant.image_url}
                        alt={pant.color}
                        className="w-full h-20 object-cover rounded mb-1"
                      />
                      <p className="text-xs text-gray-600">
                        {pant.color} • {pant.pattern}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Shoes */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">👟 Shoes</h3>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-200 max-h-96 overflow-y-auto space-y-2">
                {shoes.length === 0 ? (
                  <p className="text-gray-500 text-sm">No shoes added yet</p>
                ) : (
                  shoes.map((shoe) => (
                    <div
                      key={shoe.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, shoe)}
                      className="bg-white p-2 rounded cursor-move hover:shadow-md transition border border-gray-200"
                    >
                      <img
                        src={shoe.image_url}
                        alt={shoe.color}
                        className="w-full h-20 object-cover rounded mb-1"
                      />
                      <p className="text-xs text-gray-600">
                        {shoe.color} • {shoe.pattern}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Outfit Canvas */}
          <div className="lg:col-span-2">
            <OutfitCanvas
              selectedOutfit={selectedOutfit}
              onDrop={handleDrop}
              onClear={clearSlot}
            />

            {/* Save Outfit Section */}
            <div className="mt-6 bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
              <h3 className="font-semibold text-gray-800 mb-3">💾 Save This Outfit</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={outfitName}
                  onChange={(e) => setOutfitName(e.target.value)}
                  placeholder="e.g., Weekend Casual, Date Night"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={handleSaveOutfit}
                  disabled={
                    saving ||
                    !selectedOutfit.shirt ||
                    !selectedOutfit.pant ||
                    !selectedOutfit.shoe ||
                    !outfitName.trim()
                  }
                  className="px-6 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {saving ? "Saving..." : "Save Outfit"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
