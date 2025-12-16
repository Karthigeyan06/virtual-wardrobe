/**
 * OutfitCanvas Component
 * Displays drag-and-drop zones for building an outfit with shirt, pants, and shoes
 */
export default function OutfitCanvas({ selectedOutfit, onDrop, onClear }) {
  const DropZone = ({ type, label, icon, item }) => (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, type)}
      className="relative bg-gradient-to-b from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-48 flex flex-col items-center justify-center transition hover:border-purple-400 hover:bg-purple-50 group cursor-pointer"
    >
      {item ? (
        <>
          <img
            src={item.image_url}
            alt={item.color}
            className="w-full h-40 object-cover rounded mb-2"
          />
          <div className="text-center">
            <p className="font-semibold text-gray-800">{item.color}</p>
            <p className="text-xs text-gray-600">{item.pattern}</p>
          </div>
          <button
            onClick={() => onClear(type)}
            className="mt-2 text-xs text-red-600 hover:text-red-800 hover:bg-red-50 px-2 py-1 rounded transition"
          >
            ✕ Remove
          </button>
        </>
      ) : (
        <>
          <div className="text-4xl mb-2 group-hover:scale-110 transition">{icon}</div>
          <p className="font-medium text-gray-600 text-center">{label}</p>
          <p className="text-xs text-gray-500 text-center mt-2">Drag from left panel</p>
        </>
      )}
    </div>
  );

  return (
    <div>
      <h3 className="font-semibold text-gray-800 mb-4">Your Outfit</h3>

      {selectedOutfit.shirt &&
      selectedOutfit.pant &&
      selectedOutfit.shoe ? (
        /* Complete Outfit Preview */
        <div className="bg-gradient-to-b from-yellow-50 to-orange-50 rounded-lg p-6 border-2 border-yellow-200">
          <div className="text-center mb-4">
            <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
              ✓ Complete Outfit
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <img
                src={selectedOutfit.shirt.image_url}
                alt="shirt"
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <p className="text-xs font-semibold text-gray-700">
                {selectedOutfit.shirt.color}
              </p>
            </div>
            <div className="text-center">
              <img
                src={selectedOutfit.pant.image_url}
                alt="pant"
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <p className="text-xs font-semibold text-gray-700">
                {selectedOutfit.pant.color}
              </p>
            </div>
            <div className="text-center">
              <img
                src={selectedOutfit.shoe.image_url}
                alt="shoe"
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <p className="text-xs font-semibold text-gray-700">
                {selectedOutfit.shoe.color}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Empty Drop Zones */
        <div className="grid grid-cols-3 gap-4">
          <DropZone
            type="shirt"
            label="Drop Shirt"
            icon="👕"
            item={selectedOutfit.shirt}
          />
          <DropZone
            type="pant"
            label="Drop Pants"
            icon="👖"
            item={selectedOutfit.pant}
          />
          <DropZone
            type="shoe"
            label="Drop Shoes"
            icon="👟"
            item={selectedOutfit.shoe}
          />
        </div>
      )}

      {/* Progress Indicator */}
      {!(selectedOutfit.shirt && selectedOutfit.pant && selectedOutfit.shoe) && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Progress:</span> {
              [selectedOutfit.shirt, selectedOutfit.pant, selectedOutfit.shoe].filter(
                Boolean
              ).length
            }
            /3 items selected
          </p>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{
                width: `${
                  ([selectedOutfit.shirt, selectedOutfit.pant, selectedOutfit.shoe].filter(
                    Boolean
                  ).length /
                    3) *
                  100
                }%`,
              }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}
