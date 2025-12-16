# 📚 Component Reference Guide

Quick reference for all components and their APIs.

---

## 🏠 App.jsx

**Purpose**: Main application container, tab navigation, global state

### State
```javascript
const [activeTab, setActiveTab] = useState("items"); // "items" | "builder" | "history"
const [items, setItems] = useState([]);
const [loading, setLoading] = useState(true);
```

### Key Methods
```javascript
// Fetch items from Supabase on mount
useEffect(() => {
  const fetchItems = async () => {
    const { data } = await supabase.from("items").select("*");
    setItems(data);
  }
}, []);

// Refresh items after changes
const handleItemAdded = () => { /* refetch */ }
```

### Props to Children
```javascript
<ItemsTab items={items} onItemAdded={handleItemAdded} />
<OutfitBuilder items={items} />
<OutfitHistory />
```

### Layout
- Header with title
- Sticky navigation tabs
- Main content area
- Footer

---

## 👕 ItemsTab.jsx

**Purpose**: Display wardrobe items with filtering and categorization

### Props
```javascript
interface Props {
  items: Array<Item>,           // All items from Supabase
  onItemAdded: Function         // Callback to refresh items
}
```

### State
```javascript
const [activeCategory, setActiveCategory] = useState("shirt");
const [selectedColor, setSelectedColor] = useState("");
const [selectedPattern, setSelectedPattern] = useState("");
```

### Computed Values
```javascript
// Filter items by category and selected filters
const filteredItems = items.filter((item) => {
  const categoryMatch = item.type.toLowerCase() === activeCategory;
  const colorMatch = !selectedColor || item.color?.toLowerCase().includes(selectedColor);
  const patternMatch = !selectedPattern || item.pattern === selectedPattern;
  return categoryMatch && colorMatch && patternMatch;
});

// Extract unique values for dropdowns
const colors = [...new Set(items.map((i) => i.color).filter(Boolean))];
const patterns = [...new Set(items.map((i) => i.pattern).filter(Boolean))];
```

### Key Methods
```javascript
// Toggle favorite status
const handleToggleFavorite = async (itemId, currentFavorite) => {
  await supabase.from("items").update({ is_favorite: !currentFavorite }).eq("id", itemId);
  onItemAdded(); // Refresh
}

// Delete item with confirmation
const handleDeleteItem = async (itemId) => {
  if (!window.confirm("Delete this item?")) return;
  await supabase.from("items").delete().eq("id", itemId);
  onItemAdded();
}
```

### Child Components
```javascript
<ItemUploader onItemAdded={onItemAdded} />
<ItemCard item={item} onToggleFavorite={...} onDelete={...} />
```

---

## 📸 ItemUploader.jsx

**Purpose**: Upload multiple items with metadata

### Props
```javascript
interface Props {
  onItemAdded: Function  // Callback after successful upload
}
```

### State
```javascript
const [type, setType] = useState("shirt");           // Category
const [color, setColor] = useState("");              // Required
const [pattern, setPattern] = useState("solid");     // Selected
const [files, setFiles] = useState([]);              // Selected files
const [uploading, setUploading] = useState(false);   // Loading state
```

### Key Methods
```javascript
// Handle file selection
const handleFileSelect = (e) => {
  setFiles([...e.target.files]);
}

// Upload items to Supabase
const handleUpload = async () => {
  setUploading(true);
  for (const file of files) {
    // 1. Upload image to storage
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}_${file.name}`;
    await supabase.storage.from("Wardrobe").upload(fileName, file);
    
    // 2. Get public URL
    const { data: urlData } = supabase.storage.from("Wardrobe").getPublicUrl(fileName);
    
    // 3. Save metadata to database
    await supabase.from("items").insert({
      type,
      color: color.trim(),
      pattern,
      image_url: urlData.publicUrl,
      is_favorite: false
    });
  }
  onItemAdded();
}
```

### Validation
```javascript
- At least one file selected
- Color must be provided
- Pattern must be selected
- File type validation
- File size limits (optional)
```

---

## 🎴 ItemCard.jsx

**Purpose**: Display individual item with actions

### Props
```javascript
interface Props {
  item: {
    id: UUID,
    type: string,
    color: string,
    pattern: string,
    image_url: string,
    is_favorite: boolean
  },
  onToggleFavorite: Function,  // Click heart
  onDelete: Function           // Click delete
}
```

### Features
```javascript
- Image display with hover zoom
- Favorite heart button (🤍 → ❤️)
- Color and pattern labels
- Delete button
- Responsive sizing
```

### Styling
```css
- Hover shadow effect
- Image zoom on hover
- Responsive height (h-40)
- Rounded corners
- Smooth transitions
```

---

## 🎨 OutfitBuilder.jsx

**Purpose**: Create outfits using drag-and-drop

### Props
```javascript
interface Props {
  items: Array<Item>  // All items for dragging
}
```

### State
```javascript
const [selectedOutfit, setSelectedOutfit] = useState({
  shirt: null,
  pant: null,
  shoe: null
});
const [outfitName, setOutfitName] = useState("");
const [saving, setSaving] = useState(false);
```

### Computed Values
```javascript
const shirts = items.filter((i) => i.type === "shirt");
const pants = items.filter((i) => i.type === "pant");
const shoes = items.filter((i) => i.type === "shoe");
```

### Key Methods
```javascript
// Start drag
const handleDragStart = (e, item) => {
  e.dataTransfer.effectAllowed = "copy";
  e.dataTransfer.setData("item", JSON.stringify(item));
}

// Handle drop
const handleDrop = (e, slotType) => {
  e.preventDefault();
  const item = JSON.parse(e.dataTransfer.getData("item"));
  
  if (item.type === slotType) {
    setSelectedOutfit((prev) => ({
      ...prev,
      [slotType]: item
    }));
  }
}

// Clear a slot
const clearSlot = (slotType) => {
  setSelectedOutfit((prev) => ({
    ...prev,
    [slotType]: null
  }));
}

// Save outfit to Supabase
const handleSaveOutfit = async () => {
  if (!selectedOutfit.shirt || !selectedOutfit.pant || !selectedOutfit.shoe) {
    alert("Select all items");
    return;
  }
  
  await supabase.from("outfits").insert({
    name: outfitName.trim(),
    shirt_id: selectedOutfit.shirt.id,
    pant_id: selectedOutfit.pant.id,
    shoe_id: selectedOutfit.shoe.id
  });
}
```

### Child Component
```javascript
<OutfitCanvas 
  selectedOutfit={selectedOutfit}
  onDrop={handleDrop}
  onClear={clearSlot}
/>
```

---

## 🎯 OutfitCanvas.jsx

**Purpose**: Visual drag-and-drop interface

### Props
```javascript
interface Props {
  selectedOutfit: {
    shirt: Item | null,
    pant: Item | null,
    shoe: Item | null
  },
  onDrop: (event, slotType) => void,
  onClear: (slotType) => void
}
```

### Features
```javascript
// Drop zone for each type
const DropZone = ({ type, label, icon, item }) => (
  <div onDragOver={...} onDrop={...}>
    {item ? (
      // Show item preview
      <img src={item.image_url} />
    ) : (
      // Show empty state
      <div>{icon} {label}</div>
    )}
  </div>
)
```

### Display Modes
```javascript
// 1. Empty state (no items)
3 drop zones with icons

// 2. Partial state (1-2 items)
Drop zones with progress bar

// 3. Complete state (all 3 items)
Full outfit preview grid with success badge
```

---

## 📊 OutfitHistory.jsx

**Purpose**: View and manage saved outfits

### State
```javascript
const [outfits, setOutfits] = useState([]);
const [loading, setLoading] = useState(true);
const [expandedOutfit, setExpandedOutfit] = useState(null);
```

### Fetching
```javascript
// Fetch with nested item relations
useEffect(() => {
  const { data } = await supabase
    .from("outfits")
    .select(`
      *,
      shirt:shirt_id(id, image_url, color, pattern),
      pant:pant_id(id, image_url, color, pattern),
      shoe:shoe_id(id, image_url, color, pattern)
    `)
    .order("created_at", { ascending: false });
}, []);
```

### Key Methods
```javascript
// Delete outfit with confirmation
const handleDeleteOutfit = async (outfitId) => {
  if (!window.confirm("Delete outfit?")) return;
  await supabase.from("outfits").delete().eq("id", outfitId);
  setOutfits((prev) => prev.filter((o) => o.id !== outfitId));
}

// Format date for display
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
```

### Statistics Computed
```javascript
const totalOutfits = outfits.length;
const uniqueShirts = [...new Set(outfits.filter(o => o.shirt).map(o => o.shirt.id))].length;
const uniquePants = [...new Set(outfits.filter(o => o.pant).map(o => o.pant.id))].length;
const uniqueShoes = [...new Set(outfits.filter(o => o.shoe).map(o => o.shoe.id))].length;
```

### Display Layout
```javascript
// Outfit Cards (grid)
- Preview (3-column image grid)
- Name
- Date
- Expandable details
- Delete button

// Statistics Bar
- Total outfits
- Unique shirts used
- Unique pants used
- Unique shoes used
```

---

## 🔧 utils.js

**Purpose**: Shared utility functions

### Functions

```javascript
/**
 * formatDate(dateString: string): string
 * Converts ISO date to readable format
 * Example: "Dec 16, 2025, 2:30 PM"
 */

/**
 * getUniqueValues(array: Array, key: string): Array
 * Extracts unique values from array of objects
 * Used for filter dropdowns
 */

/**
 * filterItems(items: Array, filters: Object): Array
 * Filter items by type, color, pattern, favorite status
 * Flexible filtering utility
 */

/**
 * generateUniqueFilename(file: File): string
 * Creates unique filename for storage
 * Format: timestamp_random.extension
 */

/**
 * validateImageFile(file: File): Object
 * Validates image file type and size
 * Returns { isValid, error }
 */

/**
 * getColorStyle(color: string): string
 * Maps color names to hex/RGB values
 * Used for color-coded UI elements
 */
```

---

## 📱 Props & Types Reference

### Item Type
```javascript
{
  id: UUID,
  type: "shirt" | "pant" | "shoe",
  color: string,
  pattern: string,
  image_url: string,
  is_favorite: boolean,
  created_at: timestamp
}
```

### Outfit Type
```javascript
{
  id: UUID,
  name: string,
  shirt_id: UUID,
  pant_id: UUID,
  shoe_id: UUID,
  shirt: Item,           // Nested (in queries)
  pant: Item,            // Nested
  shoe: Item,            // Nested
  created_at: timestamp,
  updated_at: timestamp
}
```

---

## 🔄 Data Flow Summary

```
User Action         → Component         → Supabase Action
─────────────────────────────────────────────────────────
Upload item       → ItemUploader      → Storage + INSERT
Toggle favorite   → ItemCard          → UPDATE is_favorite
Filter items      → ItemsTab          → (Client-side filter)
Delete item       → ItemCard          → DELETE from items
Drag item         → OutfitBuilder     → (Client state)
Save outfit       → OutfitBuilder     → INSERT to outfits
View history      → OutfitHistory     → SELECT with joins
Delete outfit     → OutfitHistory     → DELETE from outfits
```

---

## 🎯 Common Patterns

### Error Handling
```javascript
try {
  const { data, error } = await supabase.from('table').select('*');
  if (error) throw error;
  // Use data
} catch (error) {
  console.error('Context:', error);
  alert('User-friendly message');
} finally {
  setLoading(false);
}
```

### Optimistic Updates
```javascript
// Show change immediately, save in background
setItems(prev => prev.map(i => i.id === id ? {...i, is_favorite: true} : i));
await supabase.from('items').update({is_favorite: true}).eq('id', id);
```

### Conditional Rendering
```javascript
// Show content when data is ready
{loading ? (
  <div>Loading...</div>
) : data.length === 0 ? (
  <div>No data</div>
) : (
  <div>Content</div>
)}
```

---

## 📞 API Endpoints Used

```javascript
// Read Items
supabase.from("items").select("*").order("created_at", {ascending: false})
supabase.from("items").select("*").eq("type", "shirt")

// Create Item
supabase.from("items").insert({type, color, pattern, image_url, is_favorite})

// Update Item
supabase.from("items").update({is_favorite: true}).eq("id", itemId)

// Delete Item
supabase.from("items").delete().eq("id", itemId)

// Read Outfits with nested items
supabase.from("outfits").select(`*,
  shirt:shirt_id(...),
  pant:pant_id(...),
  shoe:shoe_id(...)
`).order("created_at", {ascending: false})

// Create Outfit
supabase.from("outfits").insert({name, shirt_id, pant_id, shoe_id})

// Delete Outfit
supabase.from("outfits").delete().eq("id", outfitId)

// Storage Upload
supabase.storage.from("Wardrobe").upload(fileName, file)

// Storage Get URL
supabase.storage.from("Wardrobe").getPublicUrl(fileName)
```

---

**This reference covers all components and their usage patterns! 📚**
