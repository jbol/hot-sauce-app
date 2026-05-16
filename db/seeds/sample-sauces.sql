-- Seed user for pre-loaded sauces
INSERT OR IGNORE INTO users (id, username, email, password_hash)
VALUES (1, 'HotSauceBot', 'bot@hotsaucetracker.com',
        '$2b$10$placeholder-not-a-real-login');

-- =============================================
-- Classic / Everyday Hot Sauces
-- =============================================
INSERT OR IGNORE INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, added_by)
VALUES
  ('Sriracha', 'Huy Fong', 'The iconic rooster sauce — garlic-forward with a sweet heat that goes on everything', 'Red Jalapeno', 1000, 2500, 1),
  ('Cholula Original', 'Cholula', 'Balanced heat with a smooth, slightly smoky finish from arbol and piquin peppers', 'Arbol & Piquin', 1000, 2000, 1),
  ('Crystal Hot Sauce', 'Crystal', 'A Louisiana classic — bright, vinegary cayenne sauce with mild heat', 'Cayenne', 2000, 4000, 1),
  ('Tabasco Original Red', 'Tabasco', 'The original barrel-aged hot sauce, thin and vinegary with a sharp bite', 'Tabasco', 2500, 5000, 1),
  ('Tapatio', 'Tapatio', 'Smooth Mexican-style sauce with a warm, lingering heat', 'Red Pepper', 3000, 5000, 1),
  ('Frank''s RedHot Original', 'Frank''s RedHot', 'The buffalo wing sauce — tangy cayenne with a buttery finish', 'Cayenne', 450, 900, 1),
  ('Valentina Extra Hot', 'Valentina', 'Thick, slightly sweet Mexican sauce with more kick than the original', 'Arbol', 900, 2100, 1),
  ('Texas Pete Original', 'Texas Pete', 'Bright, vinegary hot sauce with modest heat — a Southern staple', 'Cayenne', 747, 750, 1),
  ('Louisiana Hot Sauce', 'Louisiana', 'Simple aged cayenne and vinegar — the definition of Louisiana style', 'Cayenne', 450, 900, 1),
  ('El Yucateco Green Habanero', 'El Yucateco', 'Bright green habanero sauce with a fruity, tropical burn', 'Habanero', 5790, 8910, 1),
  ('El Yucateco XXXtra Hot', 'El Yucateco', 'The fiery black label — smoky roasted habanero with serious heat', 'Habanero', 11600, 12400, 1),
  ('Yellowbird Habanero', 'Yellowbird', 'Thick, all-natural habanero with tangerine and carrots — fruity and hot', 'Habanero', 12000, 16000, 1);

-- =============================================
-- Hot Ones Featured Sauces
-- =============================================
INSERT OR IGNORE INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, added_by)
VALUES
  ('The Last Dab: Apollo', 'Heatonist', 'The Hot Ones finale sauce made with Pepper X and Apollo pepper — volcanic heat with surprising depth', 'Pepper X & Apollo', 2000000, 3000000, 1),
  ('The Last Dab XXX', 'Heatonist', 'Triple Pepper X blend — one of the hottest sauces ever on Hot Ones', 'Pepper X', 2000000, 3000000, 1),
  ('The Last Dab Reduxx', 'Heatonist', 'Pepper X with chocolate and cinnamon notes — pain with complexity', 'Pepper X', 2000000, 3000000, 1),
  ('The Classic', 'Heatonist', 'The Hot Ones starter sauce — approachable garlic habanero that''s all flavor', 'Habanero', 1800, 3500, 1),
  ('Los Calientes Rojo', 'Heatonist', 'Sean Evans'' collab — smoked red jalapeño and chipotle with a sweet kick', 'Red Jalapeno & Chipotle', 36000, 49000, 1),
  ('Los Calientes Verde', 'Heatonist', 'Green serrano and tomatillo with a citrusy, tangy bite', 'Serrano', 36000, 49000, 1),
  ('Da Bomb Beyond Insanity', 'Da Bomb', 'The infamous Hot Ones sauce that makes every guest cry — pure extract heat', 'Habanero & Extract', 135600, 135600, 1),
  ('Da Bomb The Final Answer', 'Da Bomb', 'Even hotter than Beyond Insanity — one of the hottest extract sauces ever made', 'Habanero & Extract', 1500000, 1500000, 1),
  ('Apollo', 'Pepper X', 'Ed Currie''s latest creation — successor to Carolina Reaper with mind-melting heat', 'Apollo', 2500000, 3000000, 1);

-- =============================================
-- Fan Favorite / Craft Hot Sauces
-- =============================================
INSERT OR IGNORE INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, added_by)
VALUES
  ('Secret Aardvark Habanero', 'Secret Aardvark', 'Portland cult classic — roasted habanero and tomato with Caribbean spices', 'Habanero', 5000, 10000, 1),
  ('Queen Majesty Scotch Bonnet & Ginger', 'Queen Majesty', 'Scotch bonnet with ginger and lemon — bright, Caribbean-inspired heat', 'Scotch Bonnet', 10000, 15000, 1),
  ('Dirty Dick''s Hot Pepper Sauce', 'Dirty Dick''s', 'Tropical habanero sauce with banana, mango, and brown sugar', 'Habanero', 6000, 12000, 1),
  ('Heartbeat Pineapple Habanero', 'Heartbeat', 'Small-batch Canadian sauce — sweet pineapple meets habanero fire', 'Habanero', 12000, 18000, 1),
  ('Torchbearer Garlic Reaper', 'Torchbearer', 'Creamy garlic sauce with Carolina Reaper — amazing flavor, devastating heat', 'Carolina Reaper', 116000, 316000, 1),
  ('Bravado Spice Black Garlic Reaper', 'Bravado Spice', 'Black garlic and Carolina Reaper — rich, savory, and brutally hot', 'Carolina Reaper', 100000, 300000, 1),
  ('Adoboloco Hamajang', 'Adoboloco', 'Hawaiian smoked ghost pepper sauce — smoky, sweet, and seriously hot', 'Ghost Pepper', 32000, 60000, 1),
  ('Small Axe Peppers The Bronx', 'Small Axe Peppers', 'Made from peppers grown in Bronx community gardens — bright red jalapeño', 'Red Jalapeno', 1500, 3000, 1),
  ('Marie Sharp''s Beware', 'Marie Sharp''s', 'Belizean habanero with carrots and lime — the famous orange label', 'Habanero', 5000, 15000, 1),
  ('Pain Is Good Louisiana Style', 'Pain Is Good', 'Cayenne and garlic with a vinegar punch — bold and straightforward', 'Cayenne', 3000, 5000, 1);

-- =============================================
-- Super Hots / Extreme
-- =============================================
INSERT OR IGNORE INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, added_by)
VALUES
  ('Mad Dog 357', 'Mad Dog', 'Legendary super-hot sauce with habanero and extract — not for beginners', 'Habanero & Extract', 357000, 357000, 1),
  ('Blair''s Mega Death Sauce', 'Blair''s', 'Habanero, cayenne, and extract with a liquid fury skull keychain', 'Habanero & Extract', 550000, 550000, 1),
  ('Hellfire Fear This', 'Hellfire', 'Trinidad Scorpion base with pineapple and mango — tropical inferno', 'Trinidad Scorpion', 120000, 180000, 1),
  ('PuckerButt Reaper Squeezins', 'PuckerButt', 'Pure Carolina Reaper mash from the pepper''s creator Ed Currie — weapons-grade', 'Carolina Reaper', 1500000, 2200000, 1),
  ('Exhorresco 7 Pot Primo', 'Burns & McCoy', 'Featured on Hot Ones — 7 Pot Primo with a deep, slow-building burn', '7 Pot Primo', 120000, 250000, 1);
