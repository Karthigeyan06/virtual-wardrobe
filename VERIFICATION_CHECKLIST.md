# ✅ Virtual Wardrobe - Setup Verification Checklist

Complete this checklist to ensure your app is fully set up and working.

---

## 🔧 Prerequisites

- [ ] Node.js installed (run `node --version`)
- [ ] npm installed (run `npm --version`)
- [ ] Supabase account created at [supabase.com](https://supabase.com)
- [ ] New Supabase project created

---

## 📦 Installation

- [ ] Clone/download project files
- [ ] Run `npm install` in project root
- [ ] Verify `@supabase/supabase-js` is installed
- [ ] Verify TailwindCSS is installed

---

## 🗄️ Supabase Setup

### Database Schema
- [ ] Copied `DATABASE_SCHEMA.sql` content
- [ ] Opened Supabase SQL Editor
- [ ] Pasted SQL and ran it successfully
- [ ] No SQL errors reported
- [ ] `items` table created (check in Tables view)
- [ ] `outfits` table created (check in Tables view)
- [ ] Tables have columns with correct types

### Storage
- [ ] Navigated to Storage in Supabase
- [ ] Created new bucket named `Wardrobe`
- [ ] Bucket is set to **public** (not private)
- [ ] Can see bucket in storage list

### API Keys
- [ ] Went to Project Settings → API
- [ ] Copied **Project URL** (starts with https://)
- [ ] Copied **Anon Key** (long string)

---

## 🌍 Environment Setup

- [ ] Created `.env.local` file in project root
- [ ] Added `VITE_SUPABASE_URL=https://your-project.supabase.co`
- [ ] Added `VITE_SUPABASE_ANON_KEY=your-key-here`
- [ ] File saved successfully
- [ ] Did NOT commit `.env.local` to git

---

## 🚀 Application Launch

```bash
# Terminal commands to run:
npm run dev

# Expected output:
#   VITE v7.2.4  ready in XXX ms
#   ➜  Local:   http://localhost:5173/
#   ➜  press h to show help
```

- [ ] App started without errors
- [ ] Terminal shows `localhost:5173` (or similar)
- [ ] Browser opens to app automatically (or open manually)
- [ ] Page loads successfully

---

## 🎨 UI Verification

### Layout
- [ ] Header with "Virtual Wardrobe" title visible
- [ ] 3 navigation tabs visible: "👕 My Items", "🎨 Build Outfit", "📸 Outfit History"
- [ ] Footer with copyright text visible

### My Items Tab
- [ ] Uploader form visible with:
  - [ ] Category dropdown (Shirt, Pant, Shoe)
  - [ ] Color input field
  - [ ] Pattern dropdown
  - [ ] File input (accepts multiple)
  - [ ] "Upload Items" button
- [ ] Category tabs below uploader:
  - [ ] 👕 Shirts tab
  - [ ] 👖 Pants tab
  - [ ] 👟 Shoes tab
- [ ] Filter section with:
  - [ ] "Filter by Color" dropdown (empty if no items)
  - [ ] "Filter by Pattern" dropdown (empty if no items)
- [ ] Grid area for items (empty state message)

### Build Outfit Tab
- [ ] Left panel with 3 sections:
  - [ ] 👕 Shirts list (scrollable)
  - [ ] 👖 Pants list (scrollable)
  - [ ] 👟 Shoes list (scrollable)
- [ ] Right panel with:
  - [ ] Title "Your Outfit"
  - [ ] 3 drop zones for shirt/pant/shoes
  - [ ] Progress indicator showing "0/3"
- [ ] Save section with:
  - [ ] Outfit name input
  - [ ] "Save Outfit" button (disabled initially)

### Outfit History Tab
- [ ] "Outfit History" heading
- [ ] Description text
- [ ] Empty state message (if no outfits)
- [ ] Statistics section (will appear once outfits are saved)

---

## 🧪 Feature Testing

### Upload Items
1. [ ] Select "Shirt" from category dropdown
2. [ ] Enter "Blue" in color field
3. [ ] Select "Solid" from pattern dropdown
4. [ ] Click file input and select a test image
5. [ ] Click "Upload Items"
6. [ ] Wait for success message
7. [ ] Check Supabase: Items table should have 1 row
8. [ ] Check Supabase Storage: Image file should exist in `Wardrobe/` bucket
9. [ ] Item should appear in grid

### Verify Item Display
1. [ ] Image displays in grid
2. [ ] Color and pattern labels show (e.g., "Blue • Solid")
3. [ ] Heart icon appears (should be white 🤍)

### Filter Items
1. [ ] Upload 2-3 more items (different colors)
2. [ ] Click "Filter by Color" dropdown
3. [ ] Should list colors of uploaded items
4. [ ] Select a color
5. [ ] Grid should filter to only that color
6. [ ] Upload an item with different pattern
7. [ ] Click "Filter by Pattern" dropdown
8. [ ] Select a pattern
9. [ ] Grid should filter by both color AND pattern

### Mark Favorite
1. [ ] Click heart on an item card
2. [ ] Heart should turn red ❤️
3. [ ] Click again to un-favorite
4. [ ] Heart should turn white 🤍
5. [ ] Check Supabase: Item's `is_favorite` should toggle

### Delete Item
1. [ ] Click delete button on an item
2. [ ] Confirmation dialog should appear
3. [ ] Click "OK"
4. [ ] Item should disappear from grid
5. [ ] Check Supabase: Item should be deleted from table

### Build Outfit
1. [ ] Go to "Build Outfit" tab
2. [ ] Upload items of all 3 types (if not done already)
3. [ ] Try dragging shirt from left panel to drop zone
4. [ ] Shirt should appear in canvas
5. [ ] Progress should show "1/3"
6. [ ] Drag pants to drop zone
7. [ ] Progress should show "2/3"
8. [ ] Drag shoes to drop zone
9. [ ] Progress should show "3/3"
10. [ ] Full outfit preview should appear
11. [ ] Try dragging wrong item type (e.g., shirt to pant zone)
12. [ ] Should not accept (visual feedback)

### Complete Outfit Preview
1. [ ] When all 3 items selected, should show:
   - [ ] Green "✓ Complete Outfit" badge
   - [ ] 3-column grid with thumbnails
   - [ ] Color labels under each item
2. [ ] Can click "Remove" to clear items individually

### Save Outfit
1. [ ] Select complete outfit (all 3 items)
2. [ ] Enter outfit name (e.g., "Casual Monday")
3. [ ] "Save Outfit" button should be enabled
4. [ ] Click "Save Outfit"
5. [ ] Success message should appear
6. [ ] Check Supabase: New row in `outfits` table
7. [ ] Should have: name, shirt_id, pant_id, shoe_id, created_at

### Outfit History
1. [ ] Go to "Outfit History" tab
2. [ ] Saved outfit should appear as card
3. [ ] Card should show:
   - [ ] 3-image thumbnail grid
   - [ ] Outfit name
   - [ ] Save date/time
   - [ ] "Show details" button
4. [ ] Click "Show details"
5. [ ] Should expand to show:
   - [ ] 👕 Shirt: Color • Pattern
   - [ ] 👖 Pants: Color • Pattern
   - [ ] 👟 Shoes: Color • Pattern
6. [ ] Click "Hide details" to collapse
7. [ ] Statistics section should show:
   - [ ] Total Outfits (count)
   - [ ] Unique Shirts (count)
   - [ ] Unique Pants (count)
   - [ ] Unique Shoes (count)

### Delete Outfit
1. [ ] Click "Delete Outfit" button
2. [ ] Confirmation dialog should appear
3. [ ] Click "OK"
4. [ ] Outfit should disappear
5. [ ] Check Supabase: Outfit should be deleted
6. [ ] Statistics should update

---

## 🎯 Tab Navigation

- [ ] Click each tab multiple times
- [ ] Content should change appropriately
- [ ] Active tab should be highlighted (purple)
- [ ] Inactive tabs should be gray
- [ ] No console errors appear

---

## 📱 Responsive Design

### Desktop (1200px+)
- [ ] All 3 columns visible in outfit builder
- [ ] 5+ item columns in grid
- [ ] No horizontal scrolling
- [ ] All text readable

### Tablet (640px-1024px)
- [ ] Grid shows 3-4 columns
- [ ] Builder shows 2-column layout
- [ ] No overlap
- [ ] Buttons still clickable

### Mobile (<640px)
- [ ] Grid shows 2 columns (or 1)
- [ ] Filters stack vertically
- [ ] Builder stacks vertically
- [ ] Horizontal scroll only if necessary
- [ ] Touch targets large enough

---

## 🐛 Error Handling

Test error scenarios:

### Upload Without Metadata
- [ ] Leave color field empty
- [ ] Try to upload
- [ ] Should show error message

### Upload Without File
- [ ] Click upload with no file selected
- [ ] Should show error message

### Save Outfit Without All Items
- [ ] Select only 2 items
- [ ] Try to save
- [ ] Should show error or disabled button

### Network Issues (Simulate)
- [ ] Disconnect internet (or use DevTools)
- [ ] Try to perform action
- [ ] Should show error gracefully
- [ ] No white screens or crashes

---

## 🔍 Console Check

Open DevTools (F12) and check:

- [ ] No red error messages
- [ ] No critical warnings
- [ ] Console should be relatively clean
- [ ] Network tab shows successful Supabase calls

---

## ⚡ Performance

- [ ] Page loads in <3 seconds
- [ ] No noticeable lag when scrolling
- [ ] No lag when clicking buttons
- [ ] Drag and drop is smooth
- [ ] Images load reasonably fast

---

## 🔐 Security Checks

- [ ] `.env.local` is in `.gitignore`
- [ ] No API keys in code files
- [ ] No passwords logged to console
- [ ] Supabase only accessed via client SDK
- [ ] Storage URLs are public (as intended)

---

## 📊 Database Integrity

Check Supabase Tables:

### Items Table
- [ ] Correct number of items
- [ ] All required fields populated
- [ ] `created_at` timestamps exist
- [ ] `is_favorite` shows correct boolean
- [ ] `image_url` points to storage

### Outfits Table
- [ ] Correct number of outfits
- [ ] `shirt_id`, `pant_id`, `shoe_id` all reference valid items
- [ ] `name` field populated
- [ ] `created_at` timestamps exist

### Storage
- [ ] All images accessible (can open URLs in browser)
- [ ] File naming is consistent
- [ ] No orphaned files

---

## ✨ Final Checks

- [ ] All features working as documented
- [ ] No console errors
- [ ] Mobile-responsive verified
- [ ] Can complete full workflow: Upload → Filter → Build → Save → View
- [ ] Ready for use!

---

## 🆘 Troubleshooting Scenarios

| Issue | Cause | Solution |
|-------|-------|----------|
| App won't start | Missing env vars | Check `.env.local` exists with correct keys |
| Images not uploading | Storage bucket wrong | Check bucket name is exactly "Wardrobe" |
| Filters empty | No items uploaded | Upload some items first |
| Drag & drop not working | Browser issue | Try Chrome/Firefox, check DevTools |
| Database errors | Schema not run | Copy and paste `DATABASE_SCHEMA.sql` again |
| Items not showing | Query error | Check Supabase permissions in RLS policies |

---

## 📝 Notes

**Successful Setup Indicators:**
- ✅ All 3 tabs work
- ✅ Can upload images
- ✅ Can filter items
- ✅ Can build outfits
- ✅ Can save and view outfits
- ✅ No console errors
- ✅ Responsive on mobile

**Sign of Incomplete Setup:**
- ❌ Upload button doesn't work
- ❌ "No items" always shown
- ❌ Can't drag items
- ❌ Can't save outfits
- ❌ Console shows errors

---

## ✅ Sign-Off

Once you've completed this checklist:

```javascript
// Your app is ready! 🎉
console.log("Virtual Wardrobe App is fully functional!");
console.log("Enjoy organizing your style! ✨👗👔👠");
```

**Date Completed:** ________________
**Tester Name:** ________________
**Notes:** ________________________________________________

---

**Great job getting your app running! 🚀**
