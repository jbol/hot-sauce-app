-- Insert a demo user (password is "password123" hashed with bcrypt)
-- We'll use this for seeding only; real users register through the app
INSERT OR IGNORE INTO users (id, username, email, password_hash)
VALUES (1, 'saucelover', 'demo@example.com',
        '$2b$10$placeholder-hash-replaced-at-seed-time');

-- Sample sauces
INSERT OR IGNORE INTO sauces (name, brand, description, pepper_type, scoville_min, scoville_max, added_by)
VALUES
  ('Sriracha',            'Huy Fong',      'The classic rooster sauce',                    'Red Jalapeno',      1000,   2500,  1),
  ('Cholula Original',    'Cholula',        'Balanced heat with a smooth finish',           'Arbol & Piquin',    1000,   2000,  1),
  ('The Last Dab XXX',    'Hot Ones',       'Triple pepper blend, surprisingly flavorful',  'Pepper X',          2000000,3000000,1),
  ('Crystal Hot Sauce',   'Crystal',        'Louisiana-style cayenne pepper sauce',         'Cayenne',           2000,   4000,  1),
  ('Secret Aardvark',     'Secret Aardvark','Habanero with roasted tomatoes',               'Habanero',          5000,   10000, 1);
