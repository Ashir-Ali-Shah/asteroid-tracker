CREATE TABLE IF NOT EXISTS watchlist_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asteroid_id VARCHAR(255) NOT NULL,
    asteroid_name VARCHAR(255) NOT NULL,
    user_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_watchlist_asteroid_id ON watchlist_items(asteroid_id);

-- Optional trigger to auto-update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_watchlist_modtime ON watchlist_items;

CREATE TRIGGER update_watchlist_modtime
BEFORE UPDATE ON watchlist_items
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();
