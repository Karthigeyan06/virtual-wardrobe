import { useState } from "react";
import { supabase } from "../App";

/**
 * ItemUploader Component
 * Handles uploading multiple items with metadata (type, color, pattern)
 */
export default function ItemUploader({ onItemAdded }) {
  const [type, setType] = useState("shirt");
  const [color, setColor] = useState("");
  const [pattern, setPattern] = useState("solid");
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Handle file selection
  const handleFileSelect = (e) => {
    setFiles([...e.target.files]);
  };

  // Upload items to Supabase
  const handleUpload = async () => {
    if (!files.length) {
      alert("Please select at least one image");
      return;
    }

    if (!color.trim()) {
      alert("Please enter a color");
      return;
    }

    setUploading(true);
    let successCount = 0;

    try {
      for (const file of files) {
        // Upload image to storage
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}_${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from("Wardrobe")
          .upload(fileName, file);

        if (uploadError) {
          console.error(`Failed to upload ${file.name}:`, uploadError);
          continue;
        }

        // Get public URL
        const { data: urlData } = supabase.storage
          .from("Wardrobe")
          .getPublicUrl(fileName);

        // Save item metadata to database
        const { error: insertError } = await supabase.from("items").insert({
          type,
          color: color.trim(),
          pattern,
          image_url: urlData.publicUrl,
          is_favorite: false,
        });

        if (insertError) {
          console.error(`Failed to save item metadata:`, insertError);
          continue;
        }

        successCount++;
      }

      if (successCount > 0) {
        alert(`Successfully uploaded ${successCount}/${files.length} item(s)`);
        setFiles([]);
        setColor("");
        setPattern("solid");
        onItemAdded(); // Refresh items list
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred during upload");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-4">📸 Add Items to Your Wardrobe</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Category Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="shirt">Shirt</option>
            <option value="pant">Pant</option>
            <option value="shoe">Shoe</option>
          </select>
        </div>

        {/* Color Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Color
          </label>
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            placeholder="e.g., Blue, Red"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Pattern Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pattern
          </label>
          <select
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="solid">Solid</option>
            <option value="striped">Striped</option>
            <option value="checked">Checked</option>
            <option value="floral">Floral</option>
            <option value="polka-dot">Polka Dot</option>
            <option value="pattern">Pattern</option>
          </select>
        </div>

        {/* File Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Select Images
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="w-full text-sm"
          />
          {files.length > 0 && (
            <p className="text-xs text-green-600 mt-1">{files.length} file(s) selected</p>
          )}
        </div>

        {/* Upload Button */}
        <div className="flex items-end">
          <button
            onClick={handleUpload}
            disabled={uploading || files.length === 0}
            className="w-full px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {uploading ? "Uploading..." : "Upload Items"}
          </button>
        </div>
      </div>
    </div>
  );
}
