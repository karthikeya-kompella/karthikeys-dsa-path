-- Add CHECK constraints to roadmap_items for position bounds
-- This provides defense in depth against extreme coordinate values

ALTER TABLE roadmap_items 
ADD CONSTRAINT position_bounds 
CHECK (
  position_x >= 0 AND position_x <= 5000 
  AND position_y >= 0 AND position_y <= 5000
);