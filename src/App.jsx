import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import ItemsTab from "./components/ItemsTab";
import OutfitBuilder from "./components/OutfitBuilder";
import OutfitHistory from "./components/OutfitHistory";

// Initialize Supabase
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export default function App() {
  const [activeTab, setActiveTab] = useState("items"); // "items", "builder", "history"
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch items from Supabase
  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("items")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        setItems(data || []);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // Callback to refresh items when a new one is added
  const handleItemAdded = () => {
    const fetchItems = async () => {
      const { data, error } = await supabase
        .from("items")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) console.error(error);
      else setItems(data || []);
    };
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">✨ Virtual Wardrobe</h1>
          <p className="text-gray-600 mt-1">Organize, style, and save your outfits</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 flex gap-0">
          <button
            onClick={() => setActiveTab("items")}
            className={`px-6 py-4 font-medium border-b-2 transition ${
              activeTab === "items"
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            👕 My Items
          </button>
          <button
            onClick={() => setActiveTab("builder")}
            className={`px-6 py-4 font-medium border-b-2 transition ${
              activeTab === "builder"
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            🎨 Build Outfit
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-6 py-4 font-medium border-b-2 transition ${
              activeTab === "history"
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            📸 Outfit History
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && activeTab === "items" ? (
          <div className="text-center py-12">
            <div className="animate-spin text-4xl mb-2">⏳</div>
            <p className="text-gray-600">Loading your wardrobe...</p>
          </div>
        ) : (
          <>
            {activeTab === "items" && (
              <ItemsTab items={items} onItemAdded={handleItemAdded} />
            )}
            {activeTab === "builder" && (
              <OutfitBuilder items={items} />
            )}
            {activeTab === "history" && (
              <OutfitHistory />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 mt-12 py-6 text-center">
        <p>Virtual Wardrobe © 2025 • Organize your style effortlessly</p>
      </footer>
    </div>
  );
}