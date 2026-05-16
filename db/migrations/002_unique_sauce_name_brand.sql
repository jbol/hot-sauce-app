-- Add unique constraint on sauce name + brand to prevent duplicates
CREATE UNIQUE INDEX IF NOT EXISTS idx_sauces_name_brand ON sauces(name, brand);
