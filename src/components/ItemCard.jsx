/**
 * ItemCard Component
 * Displays individual wardrobe item with favorite toggle and delete option
 */
export default function ItemCard({ item, onToggleFavorite, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition group overflow-hidden h-full flex flex-col">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100 flex-grow">
        <img
          src={item.image_url}
          alt={`${item.type} - ${item.color}`}
          className="w-full h-40 object-cover group-hover:scale-105 transition"
        />

        {/* Favorite Badge */}
        <div className="absolute top-2 right-2">
          <button
            onClick={onToggleFavorite}
            className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition"
            title={item.is_favorite ? "Remove from favorites" : "Add to favorites"}
          >
            {item.is_favorite ? (
              <span className="text-lg">❤️</span>
            ) : (
              <span className="text-lg">🤍</span>
            )}
          </button>
        </div>
      </div>

      {/* Item Details */}
      <div className="p-3 flex-grow flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide">
            {item.type}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {item.color && item.pattern && (
              <>
                <span className="font-medium">{item.color}</span>
                {" • "}
                <span>{item.pattern}</span>
              </>
            )}
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={onDelete}
          className="mt-2 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 rounded transition"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}
