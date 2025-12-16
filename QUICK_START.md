# Virtual Wardrobe App - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Set Up Supabase
1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project (choose your region)
3. Go to the SQL Editor
4. Copy and paste the contents of `DATABASE_SCHEMA.sql`
5. Click "Run" to set up the database

### Step 2: Create Storage Bucket
1. Go to **Storage** in Supabase
2. Click **"New bucket"**
3. Name it: `Wardrobe`
4. Make it **public**
5. Click **"Create bucket"**

### Step 3: Get Your Credentials
1. Go to **Project Settings** → **API**
2. Copy your **Project URL**
3. Copy your **Anon Key**

### Step 4: Configure Environment
1. Create `.env.local` in your project root:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Step 5: Install & Run
```bash
npm install
npm run dev
```

Visit `http://localhost:5173` 🎉

---

## 📱 Using the App

### Add Items
1. Click **"👕 My Items"** tab
2. Select category, color, pattern
3. Choose images (multiple at once!)
4. Click **"Upload Items"**

### Filter Items
- Use **Color** dropdown to filter by color
- Use **Pattern** dropdown to filter by pattern
- Filters reset when you change categories

### Mark Favorites
- Click the **heart (🤍)** on any item
- Becomes red (❤️) when favorited

### Build an Outfit
1. Click **"🎨 Build Outfit"** tab
2. **Drag** items from left panel to drop zones:
   - Drag a shirt to the shirt zone
   - Drag pants to the pants zone
   - Drag shoes to the shoes zone
3. Enter outfit name
4. Click **"Save Outfit"**

### View Outfit History
1. Click **"📸 Outfit History"** tab
2. See all your saved outfits
3. Click **"Show details"** to expand
4. See your wardrobe statistics

---

## 🛠️ Project Structure

```
src/
├── App.jsx                 # Main navigation & entry point
├── components/
│   ├── ItemsTab.jsx       # Wardrobe management
│   ├── ItemUploader.jsx   # Image upload
│   ├── ItemCard.jsx       # Item display card
│   ├── OutfitBuilder.jsx  # Drag & drop builder
│   ├── OutfitCanvas.jsx   # Drop zone canvas
│   └── OutfitHistory.jsx  # Saved outfits view
├── utils.js               # Utility functions
├── main.jsx
├── App.css
└── index.css
```

---

## 🎨 Component Overview

| Component | Purpose |
|-----------|---------|
| **App.jsx** | Main app with tab navigation |
| **ItemsTab.jsx** | Display items with filters |
| **ItemUploader.jsx** | Upload items with metadata |
| **OutfitBuilder.jsx** | Drag-and-drop outfit creation |
| **OutfitHistory.jsx** | View saved outfits + stats |

---

## 💾 Database Tables

### `items` table
- Stores: shirt, pants, shoes
- Fields: type, color, pattern, image_url, is_favorite

### `outfits` table
- Stores: saved outfit combinations
- Fields: name, shirt_id, pant_id, shoe_id

---

## 🐛 Troubleshooting

**"Images not uploading"**
- Check bucket name is `Wardrobe` (case-sensitive)
- Make sure bucket is **public**

**"Outfits not saving"**
- Select all 3 items (shirt, pant, shoe)
- Enter an outfit name

**"Database query errors"**
- Run `DATABASE_SCHEMA.sql` in SQL editor
- Check table names are lowercase

**Drag & drop not working**
- Use modern browser (Chrome, Firefox, Safari)
- Drag from left panel to drop zones

---

## 📚 Full Documentation

See **SETUP_GUIDE.md** for:
- Detailed component explanations
- Advanced Supabase setup
- Performance optimization
- Future enhancement ideas

---

## ✨ Features Checklist

- ✅ Category tabs (Shirts, Pants, Shoes)
- ✅ Color & pattern filters
- ✅ Favorite marking
- ✅ Drag-and-drop outfit builder
- ✅ Save outfits to Supabase
- ✅ Outfit history with statistics
- ✅ Mobile-responsive design
- ✅ TailwindCSS styling

---

## 🎯 Next Steps

1. **Add your first items!** 📸
2. **Build an outfit** 🎨
3. **Save it** 💾
4. **View your history** 📊

Enjoy organizing your style! ✨👗👔👠

---

Need help? Check the code comments or SETUP_GUIDE.md for more details!
