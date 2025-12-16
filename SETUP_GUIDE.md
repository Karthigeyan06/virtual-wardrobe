# Virtual Wardrobe App - Setup Guide

A complete React + Supabase virtual wardrobe application with item management, outfit building with drag-and-drop, and outfit history.

## Features Implemented

✅ **Tabs for Categorization** - Switch between "My Items", "Build Outfit", and "Outfit History"
✅ **Color & Pattern Filters** - Filter items by color and pattern for easy discovery
✅ **Favorite Marking** - Mark items as favorites and store status in Supabase
✅ **Drag & Drop Interface** - Build outfits by dragging items into designated zones
✅ **Outfit Saving** - Save complete outfits to Supabase with outfit names
✅ **Outfit History** - View all saved outfits with statistics
✅ **Responsive Design** - Mobile-friendly with TailwindCSS
✅ **Item Management** - Upload, view, and delete wardrobe items

## Project Structure

```
src/
├── App.jsx                          # Main app component with tab navigation
├── components/
│   ├── ItemsTab.jsx                # Display & manage wardrobe items
│   ├── ItemUploader.jsx             # Upload new items with metadata
│   ├── ItemCard.jsx                 # Individual item card with actions
│   ├── OutfitBuilder.jsx            # Build outfits with drag-and-drop
│   ├── OutfitCanvas.jsx             # Drop zones for outfit creation
│   └── OutfitHistory.jsx            # View saved outfits and statistics
├── main.jsx
├── index.css
├── App.css
└── assets/
```

## Setup Instructions

### 1. Install Dependencies

TailwindCSS should already be installed. Verify Supabase is installed:

```bash
npm install @supabase/supabase-js
```

### 2. Supabase Database Schema

Create the following tables in your Supabase project:

#### Table: `items`
```sql
CREATE TABLE items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL,           -- 'shirt', 'pant', 'shoe'
  color VARCHAR(100),
  pattern VARCHAR(100),
  image_url TEXT NOT NULL,
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster filtering
CREATE INDEX idx_items_type ON items(type);
CREATE INDEX idx_items_color ON items(color);
CREATE INDEX idx_items_pattern ON items(pattern);
```

#### Table: `outfits`
```sql
CREATE TABLE outfits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  shirt_id UUID REFERENCES items(id) ON DELETE CASCADE,
  pant_id UUID REFERENCES items(id) ON DELETE CASCADE,
  shoe_id UUID REFERENCES items(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_outfits_created_at ON outfits(created_at);
```

### 3. Storage Configuration

1. Create a storage bucket named `Wardrobe` in Supabase:
   - Go to Storage in your Supabase project
   - Click "New bucket"
   - Name it `Wardrobe`
   - Make it public

2. Set up CORS (if needed):
   - Storage settings → CORS configuration
   - Add your frontend URL

### 4. Environment Variables

Create a `.env.local` file in your project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from:
1. Go to Supabase project settings
2. Click "API" in the sidebar
3. Copy the project URL and anon key

### 5. Install TailwindCSS (if not already installed)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Update `tailwind.config.js`:
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 6. Add TailwindCSS to CSS

Update `src/index.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Component Architecture

### App.jsx
Main entry point that manages:
- Tab navigation (Items, Builder, History)
- Item data fetching from Supabase
- Global state passed to child components

### ItemsTab.jsx
Features:
- Category tabs (Shirts, Pants, Shoes)
- Color and pattern filters
- Item grid display
- Favorite toggle
- Delete item functionality

### ItemUploader.jsx
Features:
- Multi-file image upload
- Metadata entry (type, color, pattern)
- Progress indication
- Success/error handling

### ItemCard.jsx
Features:
- Item image display
- Metadata display (color, pattern)
- Favorite heart button
- Delete button

### OutfitBuilder.jsx
Features:
- Three panels (Shirts, Pants, Shoes)
- Drag-and-drop functionality
- Outfit preview
- Save outfit form
- Progress indicator

### OutfitCanvas.jsx
Features:
- Three drop zones (one per category)
- Visual feedback on valid/invalid drops
- Item removal
- Complete outfit preview

### OutfitHistory.jsx
Features:
- Display all saved outfits
- Expandable outfit details
- Delete outfit functionality
- Wardrobe statistics (unique items)
- Responsive grid layout

## Usage Guide

### Adding Items
1. Go to "My Items" tab
2. Select category, enter color, choose pattern
3. Select one or more images
4. Click "Upload Items"
5. Items appear in the grid

### Filtering Items
1. Select a category tab
2. Use color dropdown to filter by color
3. Use pattern dropdown to filter by pattern
4. Both filters work together

### Marking Favorites
1. Click the heart icon (🤍) on any item card
2. Turns red (❤️) when favorited
3. Filter by favorites using the filter dropdowns (optional enhancement)

### Building an Outfit
1. Go to "Build Outfit" tab
2. Drag items from left panels to drop zones (or click to see available items)
3. Build completes when all 3 slots have items
4. Enter outfit name
5. Click "Save Outfit"

### Viewing Outfit History
1. Go to "Outfit History" tab
2. See all saved outfits as cards
3. Click "Show details" to see item information
4. View wardrobe statistics at the bottom
5. Delete outfits as needed

## Key React Hooks Used

- **useState**: For component state management
- **useEffect**: For fetching data on mount and side effects
- **useCallback**: Available for optimization if needed

## Supabase Integration Details

### Authentication (Optional)
The app currently uses Supabase's anon key. For production with user-specific data, implement auth:

```javascript
// Example: Get current user
const { data: { user } } = await supabase.auth.getSession();

// Add user_id to items and outfits tables
// Filter queries by user_id
```

### Real-time Updates (Optional)
Subscribe to changes:

```javascript
const subscription = supabase
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'items' },
    (payload) => {
      // Handle change
    }
  )
  .subscribe();
```

## Styling

The app uses TailwindCSS with:
- Custom color scheme (purple and blue gradients)
- Responsive grid layouts (mobile-first)
- Hover effects and transitions
- Shadow and border utilities
- Gradient backgrounds

## Browser Support

Works on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- Lazy loading of images in grid
- Indexed database queries
- Efficient state updates
- No unnecessary re-renders with proper dependency arrays

## Future Enhancements

- User authentication for personal wardrobes
- Real-time collaboration
- Weather-based outfit suggestions
- Export outfits as images
- Color harmony suggestions
- Item search functionality
- Outfit sharing with friends
- Rating/feedback on outfits

## Troubleshooting

**Images not uploading?**
- Check Supabase storage bucket is public
- Verify bucket name is "Wardrobe"
- Check CORS settings

**Outfits not saving?**
- Verify all three items are selected
- Check outfit name is entered
- Ensure outfits table exists in Supabase

**Filters not working?**
- Make sure items have color/pattern metadata
- Check filter values match exactly

**Drag-and-drop not working?**
- Ensure you're dragging from the left panels
- Drop zones should highlight on drag over
- Check browser console for errors

## Development

Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

---

**Enjoy styling your virtual wardrobe! ✨👗👔👠**
