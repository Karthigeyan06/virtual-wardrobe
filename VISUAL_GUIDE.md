# 🎨 Virtual Wardrobe - Visual Guide & Component Flow

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      App.jsx                             │
│  (Main entry, tab navigation, data fetching)            │
└──────────────────────┬──────────────────────────────────┘
                       │
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
   ┌─────────┐   ┌──────────────┐   ┌─────────────┐
   │ ItemsTab│   │OutfitBuilder │   │OutfitHistory│
   └────┬────┘   └──────┬───────┘   └──────┬──────┘
        │               │                   │
    ┌───┴───┐      ┌────┴─────┐        ┌────┴─────┐
    ▼       ▼      ▼          ▼        ▼          ▼
┌────────┐┌────────────┐ ┌──────────┐ │Statistics │
│Uploader││ItemCard(×n)│ │Canvas    │ │Display    │
└────────┘└────────────┘ └──────────┘ └───────────┘
```

## 📊 Data Flow

```
              ┌──────────────────┐
              │  Supabase        │
              │  (Cloud DB)      │
              └────────┬─────────┘
                       │
            ┌──────────┼──────────┐
            │          │          │
       ┌────▼──┐  ┌───▼────┐ ┌──▼────┐
       │ items │  │ outfits│ │storage│
       └───┬───┘  └───┬────┘ └───┬───┘
           │          │          │
    ┌──────┴─────┐    │    ┌─────┴──────┐
    │    App.jsx │◄───┴───►│  Upload    │
    │ (useState) │         │  (Storage) │
    └──────┬─────┘         └────────────┘
           │
    ┌──────┴──────────────┬──────────────────┐
    │                     │                  │
 ┌──▼───────┐  ┌──────────▼────┐  ┌────────▼──┐
 │ItemsTab  │  │OutfitBuilder  │  │OutfitHist │
 │(Display) │  │(Drag & Drop)  │  │(View)     │
 └──────────┘  └───────────────┘  └───────────┘
```

## 🖼️ UI Layout - My Items Tab

```
┌─────────────────────────────────────────────────────────┐
│                    Virtual Wardrobe                      │
│          ✨ Organize, style, and save your outfits       │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ 👕 My Items  │  🎨 Build Outfit  │  📸 Outfit History   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│           📸 Add Items to Your Wardrobe                  │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┐
│  │Category  │  Color   │ Pattern  │ Images   │  Upload  │
│  └──────────┴──────────┴──────────┴──────────┴──────────┘
└─────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ 👕 Shirts  │  👖 Pants  │  👟 Shoes                      │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│  Filter by Color   │  Filter by Pattern                 │
└──────────────────────────────────────────────────────────┘

┌──────┬──────┬──────┬──────┬──────┐
│ Item │ Item │ Item │ Item │ Item │  Grid Display
│  ❤️  │  🤍  │  ❤️  │  🤍  │  🤍  │  (responsive)
└──────┴──────┴──────┴──────┴──────┘
```

## 🎨 UI Layout - Build Outfit Tab

```
┌──────────────────────────────────────────────────────────┐
│ 🎨 Build Your Outfit                                     │
└──────────────────────────────────────────────────────────┘

┌────────────────┬─────────────────────────────────────────┐
│  LEFT PANEL    │         OUTFIT CANVAS                   │
│  (Items)       │      (Drop Zones)                       │
│                │                                         │
│ 👕 Shirts      │  ┌──────────────────────────────────┐   │
│  ┌──────┐      │  │   👕  👖  👟                     │   │
│  │Image │ drag │  │  Shirt  Pant  Shoe             │   │
│  │Color │───►  │  │                                 │   │
│  │ • •  │      │  │  [Progress: 0/3]               │   │
│  └──────┘      │  └──────────────────────────────────┘   │
│                │                                         │
│ 👖 Pants       │  ┌──────────────────────────────────┐   │
│  ┌──────┐      │  │   Outfit Name Input              │   │
│  │Image │ drag │  │  [___________________]          │   │
│  │Color │───►  │  │  [Save Outfit Button]           │   │
│  │ • •  │      │  └──────────────────────────────────┘   │
│  └──────┘      │                                         │
│                │                                         │
│ 👟 Shoes       │                                         │
│  ┌──────┐      │                                         │
│  │Image │ drag │                                         │
│  │Color │───►  │                                         │
│  │ • •  │      │                                         │
│  └──────┘      │                                         │
└────────────────┴─────────────────────────────────────────┘
```

## 📸 UI Layout - Outfit History Tab

```
┌──────────────────────────────────────────────────────────┐
│ 📸 Outfit History                                        │
│   View and manage all your saved outfits                 │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│  Outfit Card 1        │  Outfit Card 2        │  Card 3  │
│  ┌─────────────────┐  │  ┌─────────────────┐  │          │
│  │  [Shirt][Pant]  │  │  │  [Shirt][Pant]  │  │          │
│  │    [Shoe]       │  │  │    [Shoe]       │  │          │
│  │                 │  │  │                 │  │          │
│  │ Casual Monday   │  │  │ Weekend Brunch  │  │          │
│  │ Saved 2 days ago│  │  │ Saved 1 week ago│  │          │
│  │ ▶ Show details  │  │  │ ▼ Hide details  │  │          │
│  │ 👕 Blue • Solid │  │  │                 │  │          │
│  │ 👖 Black•Solid  │  │  │                 │  │          │
│  │ 👟 White•Solid  │  │  │                 │  │          │
│  │ [Delete Outfit] │  │  │                 │  │          │
│  └─────────────────┘  │  └─────────────────┘  │          │
└──────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│ 📊 Your Wardrobe Stats                                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │    8     │  │    5     │  │    6     │  │    4     │  │
│  │ Outfits  │  │ Shirts   │  │  Pants   │  │  Shoes   │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└──────────────────────────────────────────────────────────┘
```

## 🔄 State Management Flow

### App.jsx
```javascript
useState:
  - activeTab: "items" | "builder" | "history"
  - items: Array<Item>
  - loading: boolean

useEffect:
  - Fetch items on mount
  - Setup subscriptions (optional)
```

### ItemsTab.jsx
```javascript
useState:
  - activeCategory: "shirt" | "pant" | "shoe"
  - selectedColor: string
  - selectedPattern: string

Computed:
  - filteredItems = items.filter(...)
  - colors = [...new Set(...)]
  - patterns = [...new Set(...)]

Handlers:
  - handleToggleFavorite()
  - handleDeleteItem()
```

### OutfitBuilder.jsx
```javascript
useState:
  - selectedOutfit: { shirt, pant, shoe }
  - outfitName: string
  - saving: boolean

Computed:
  - shirts = items.filter(i => i.type === 'shirt')
  - pants = items.filter(i => i.type === 'pant')
  - shoes = items.filter(i => i.type === 'shoe')

Handlers:
  - handleDragStart()
  - handleDragOver()
  - handleDrop()
  - clearSlot()
  - handleSaveOutfit()
```

### OutfitHistory.jsx
```javascript
useState:
  - outfits: Array<Outfit>
  - loading: boolean
  - expandedOutfit: UUID | null

useEffect:
  - Fetch outfits on mount with nested items

Computed:
  - Statistics (totals, uniques)

Handlers:
  - handleDeleteOutfit()
```

## 🎯 User Interaction Flow

```
START
  │
  ▼
[Open App]
  │
  ├─► Tab: My Items
  │     │
  │     ├─► Upload items (ItemUploader)
  │     │     │
  │     │     ▼
  │     │   [Images stored in Supabase Storage]
  │     │   [Metadata saved to items table]
  │     │
  │     ├─► View items (ItemsTab)
  │     │     │
  │     │     ├─► Filter by category
  │     │     ├─► Filter by color
  │     │     ├─► Filter by pattern
  │     │     │
  │     │     └─► Interact with ItemCard
  │     │           ├─► Toggle favorite ❤️
  │     │           └─► Delete item 🗑️
  │     │
  │     └─► [Items data updated in Supabase]
  │
  ├─► Tab: Build Outfit
  │     │
  │     ├─► Drag shirt from left panel
  │     ├─► Drag pant from left panel
  │     ├─► Drag shoe from left panel
  │     │
  │     ├─► Progress updates (0/3 → 1/3 → 2/3 → 3/3)
  │     │
  │     ├─► Canvas shows preview
  │     │
  │     ├─► Enter outfit name
  │     │
  │     └─► Click Save Outfit
  │           │
  │           ▼
  │         [Outfit saved to Supabase]
  │
  ├─► Tab: Outfit History
  │     │
  │     ├─► View all saved outfits
  │     │
  │     ├─► Expand outfit for details
  │     │
  │     ├─► See statistics
  │     │     └─► Total outfits, unique items
  │     │
  │     └─► Delete outfit (if needed)
  │
  └─► REPEAT ↩️

END
```

## 🔌 Supabase Integration Points

```
App.jsx
  │
  ├─► Fetch items
  │     query: SELECT * FROM items ORDER BY created_at DESC
  │
  ├─► ItemUploader
  │     ├─► Storage.upload() → Wardrobe bucket
  │     └─► INSERT items
  │
  ├─► ItemsTab
  │     ├─► UPDATE items.is_favorite
  │     └─► DELETE items
  │
  ├─► OutfitBuilder
  │     └─► INSERT outfits (with shirt_id, pant_id, shoe_id)
  │
  └─► OutfitHistory
        ├─► SELECT outfits WITH nested items
        └─► DELETE outfits
```

## 📱 Responsive Breakpoints

```
Mobile (< 640px):
  - 1 column for items grid
  - Stack filters vertically
  - SingleOutfitBuilder (no side panels on small)
  - 1 column outfit cards

Tablet (640px - 1024px):
  - 3-4 columns for items grid
  - Filters side-by-side
  - Outfit builder 2-column layout
  - 2 column outfit cards

Desktop (> 1024px):
  - 5+ columns for items grid
  - Filters side-by-side
  - Outfit builder 3-column layout
  - 3 column outfit cards
```

## 🎨 Component Composition

```
ItemsTab
  ├─ ItemUploader (child)
  └─ ItemCard (repeated child)
      └─ Props: item, onToggleFavorite, onDelete

OutfitBuilder
  └─ OutfitCanvas (child)
      └─ Props: selectedOutfit, onDrop, onClear

OutfitHistory
  └─ OutfitCard (implicit/rendered in .map)
```

## 🔐 Permission Model

```
Current (Demo):
  ├─ Public Read (SELECT)
  ├─ Public Write (INSERT)
  ├─ Public Update (UPDATE)
  └─ Public Delete (DELETE)

Production (Recommended):
  ├─ Authenticated Read
  ├─ Owner Write/Delete
  └─ Shared View for Collaborators
```

---

This visual guide should help you understand the entire application structure and flow! 🎉
