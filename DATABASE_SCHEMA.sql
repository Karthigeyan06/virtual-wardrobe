-- Virtual Wardrobe Database Schema Setup
-- Execute this SQL in your Supabase SQL editor to set up the database

-- ============================================================================
-- ITEMS TABLE
-- ============================================================================
-- Stores all wardrobe items (shirts, pants, shoes)
CREATE TABLE IF NOT EXISTS items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL CHECK (type IN ('shirt', 'pant', 'shoe')),
  color VARCHAR(100),
  pattern VARCHAR(100),
  image_url TEXT NOT NULL,
  is_favorite BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_items_type ON items(type);
CREATE INDEX IF NOT EXISTS idx_items_color ON items(color);
CREATE INDEX IF NOT EXISTS idx_items_pattern ON items(pattern);
CREATE INDEX IF NOT EXISTS idx_items_is_favorite ON items(is_favorite);
CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(created_at DESC);

-- ============================================================================
-- OUTFITS TABLE
-- ============================================================================
-- Stores saved outfit combinations
CREATE TABLE IF NOT EXISTS outfits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  shirt_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  pant_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  shoe_id UUID NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_outfits_shirt_id ON outfits(shirt_id);
CREATE INDEX IF NOT EXISTS idx_outfits_pant_id ON outfits(pant_id);
CREATE INDEX IF NOT EXISTS idx_outfits_shoe_id ON outfits(shoe_id);
CREATE INDEX IF NOT EXISTS idx_outfits_created_at ON outfits(created_at DESC);

-- ============================================================================
-- POLICIES (Row Level Security)
-- ============================================================================
-- Enable RLS on tables
ALTER TABLE items ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;

-- Items policies (anyone can read, all can write for this demo)
-- For production, you'd want to add auth constraints
CREATE POLICY "Items are publicly readable" ON items FOR SELECT USING (true);
CREATE POLICY "Items can be created by anyone" ON items FOR INSERT WITH CHECK (true);
CREATE POLICY "Items can be updated by anyone" ON items FOR UPDATE USING (true);
CREATE POLICY "Items can be deleted by anyone" ON items FOR DELETE USING (true);

-- Outfits policies
CREATE POLICY "Outfits are publicly readable" ON outfits FOR SELECT USING (true);
CREATE POLICY "Outfits can be created by anyone" ON outfits FOR INSERT WITH CHECK (true);
CREATE POLICY "Outfits can be updated by anyone" ON outfits FOR UPDATE USING (true);
CREATE POLICY "Outfits can be deleted by anyone" ON outfits FOR DELETE USING (true);

-- ============================================================================
-- FUNCTIONS
-- ============================================================================
-- Auto-update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_items_updated_at BEFORE UPDATE ON items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_outfits_updated_at BEFORE UPDATE ON outfits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================================================
-- Insert sample items for testing
-- Uncomment the following if you want to add sample data:

-- INSERT INTO items (type, color, pattern, image_url, is_favorite) VALUES
-- ('shirt', 'Blue', 'Solid', 'https://via.placeholder.com/300?text=Blue+Shirt', FALSE),
-- ('shirt', 'Red', 'Striped', 'https://via.placeholder.com/300?text=Red+Shirt', TRUE),
-- ('pant', 'Black', 'Solid', 'https://via.placeholder.com/300?text=Black+Pants', FALSE),
-- ('pant', 'Blue', 'Solid', 'https://via.placeholder.com/300?text=Blue+Pants', FALSE),
-- ('shoe', 'White', 'Solid', 'https://via.placeholder.com/300?text=White+Shoes', FALSE),
-- ('shoe', 'Black', 'Solid', 'https://via.placeholder.com/300?text=Black+Shoes', TRUE);

-- ============================================================================
-- VIEWS (Optional - for analytics)
-- ============================================================================
-- Create a view for outfit statistics
CREATE OR REPLACE VIEW outfit_stats AS
SELECT
  COUNT(*) as total_outfits,
  COUNT(DISTINCT shirt_id) as unique_shirts,
  COUNT(DISTINCT pant_id) as unique_pants,
  COUNT(DISTINCT shoe_id) as unique_shoes,
  COUNT(DISTINCT DATE(created_at)) as days_with_outfits
FROM outfits;

-- Create a view for item statistics
CREATE OR REPLACE VIEW item_stats AS
SELECT
  type,
  COUNT(*) as total_items,
  COUNT(DISTINCT color) as unique_colors,
  COUNT(DISTINCT pattern) as unique_patterns,
  COUNT(CASE WHEN is_favorite THEN 1 END) as favorite_count
FROM items
GROUP BY type;

-- ============================================================================
-- END OF SCHEMA SETUP
-- ============================================================================
