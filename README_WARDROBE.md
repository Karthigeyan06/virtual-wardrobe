# 🎨 Virtual Wardrobe App

A complete, modern React + Supabase virtual wardrobe application with drag-and-drop outfit building, filtering, favorites, and outfit history tracking.

## ✨ Features

✅ **Category Tabs** - Organize items by Shirts, Pants, Shoes
✅ **Smart Filtering** - Filter by color and pattern
✅ **Favorite Items** - Mark and save favorite pieces
✅ **Drag & Drop Outfit Builder** - Visually build outfit combinations
✅ **Outfit Saving** - Save complete outfits to Supabase
✅ **Outfit History** - View all saved outfits with statistics
✅ **Mobile Responsive** - Beautiful on all screen sizes
✅ **Image Management** - Upload, view, and delete items
✅ **Persistent Storage** - Everything saved to Supabase

## 🚀 Quick Start (5 minutes)

### 1. Supabase Setup
```bash
# 1. Create account at supabase.com
# 2. Create new project
# 3. Go to SQL Editor
# 4. Copy/paste DATABASE_SCHEMA.sql and run
# 5. Create public storage bucket named "Wardrobe"
```

### 2. Configure App
```bash
# Create .env.local with your Supabase credentials
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Run Locally
```bash
npm install
npm run dev
```

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **QUICK_START.md** | 5-minute setup guide |
| **SETUP_GUIDE.md** | Comprehensive documentation |
| **COMPONENT_REFERENCE.md** | Component API reference |
| **VISUAL_GUIDE.md** | Architecture and UI layouts |
| **DATABASE_SCHEMA.sql** | Database setup script |
| **VERIFICATION_CHECKLIST.md** | Testing checklist |
| **IMPLEMENTATION_SUMMARY.md** | Complete feature overview |

## 📁 Project Structure

```
src/
├── App.jsx                    # Main app with navigation
├── components/
│   ├── ItemsTab.jsx          # Wardrobe management
│   ├── ItemUploader.jsx      # Image upload
│   ├── ItemCard.jsx          # Item display
│   ├── OutfitBuilder.jsx     # Drag-drop builder
│   ├── OutfitCanvas.jsx      # Drop zones
│   └── OutfitHistory.jsx     # View outfits
├── utils.js                  # Helper functions
└── ...
```

## 🎯 How to Use

### 📸 Adding Items
1. Go to **"👕 My Items"** tab
2. Select category, color, pattern
3. Choose images (supports multiple)
4. Click **"Upload Items"**

### 🔍 Finding Items
1. Use **Color** dropdown to filter
2. Use **Pattern** dropdown to filter
3. Both filters work together
4. Click **❤️** to mark as favorite

### 🎨 Building Outfits
1. Go to **"🎨 Build Outfit"** tab
2. Drag shirt from left panel to drop zone
3. Drag pant from left panel to drop zone
4. Drag shoe from left panel to drop zone
5. Enter outfit name
6. Click **"Save Outfit"**

### 📊 Viewing History
1. Go to **"📸 Outfit History"** tab
2. See all saved outfits
3. Click **"Show details"** to expand
4. View wardrobe statistics

## 🗄️ Database Schema

**items** table:
```sql
id, type, color, pattern, image_url, is_favorite, created_at
```

**outfits** table:
```sql
id, name, shirt_id, pant_id, shoe_id, created_at, updated_at
```

## 🛠️ Tech Stack

- **Frontend**: React 19 with Hooks
- **Styling**: TailwindCSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Storage**: Supabase Storage
- **Build Tool**: Vite
- **Deployment**: Ready for Vercel/Netlify

## 📱 Responsive Design

- **Mobile** (< 640px): Single/dual column layouts
- **Tablet** (640-1024px): 3-4 column grids
- **Desktop** (> 1024px): 5+ column grids

## 🔧 Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## ✅ Feature Checklist

Implemented:
- [x] Category tabs
- [x] Color filtering
- [x] Pattern filtering
- [x] Favorite marking
- [x] Drag-and-drop interface
- [x] Outfit saving
- [x] Outfit history
- [x] Statistics display
- [x] Mobile responsive
- [x] Error handling
- [x] Image upload
- [x] Item deletion
- [x] Outfit deletion

## 🚀 Production Ready

This app is ready for deployment! Features include:

- ✅ Clean, commented code
- ✅ Proper error handling
- ✅ Performance optimizations
- ✅ Responsive design
- ✅ Comprehensive documentation
- ✅ Scalable architecture

## 📞 Support

Need help? Check these files:

1. **Quick problem?** → QUICK_START.md
2. **Setup issue?** → SETUP_GUIDE.md
3. **Code question?** → COMPONENT_REFERENCE.md
4. **How does it work?** → VISUAL_GUIDE.md
5. **Testing?** → VERIFICATION_CHECKLIST.md

## 🎓 Future Enhancements

Possible additions:
- User authentication for personal wardrobes
- Real-time outfit collaboration
- Weather-based outfit suggestions
- Color harmony recommendations
- Outfit sharing links
- Mobile app version
- AR try-on feature

## 📜 License

Feel free to use this app for personal projects!

## 🎉 Ready to Get Started?

1. Follow **QUICK_START.md** for setup
2. Use **VERIFICATION_CHECKLIST.md** to test
3. Enjoy organizing your style! ✨

---

**Start with the [QUICK_START.md](QUICK_START.md) file to get running in 5 minutes!** 🚀

Enjoy your virtual wardrobe! 👗👔👠✨
