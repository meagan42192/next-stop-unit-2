-- Run once against empty destination and excursion tables.
USE next_stop;

START TRANSACTION;

INSERT INTO destination (id, location, country, trip_total, length_of_stay_days, time_zone, best_time_to_visit, about, image, image2, image3, image4, image5, image6, image7, airline, flight_cost, hotel_name, hotel_cost)
VALUES
    (1, 'Hawaii', 'United States', 1760, 7, 'HST (UTC−10)', 'April–May & September–October', 'Hawaii is a tropical paradise known for its beautiful beaches, lush landscapes, volcanic scenery, and rich island culture. Whether you’re looking to relax by the ocean, explore scenic hiking trails, try local food, or experience an unforgettable adventure, Hawaii has something for every traveler.', 'https://ik.imagekit.io/fbon0i47u/hawaii2.jpg', 'https://ik.imagekit.io/fbon0i47u/hawaii7.jpg', 'https://ik.imagekit.io/fbon0i47u/hawaii6.jpg', 'https://ik.imagekit.io/fbon0i47u/hawaii5.jpg', 'https://ik.imagekit.io/fbon0i47u/hawaii4.avif', 'https://ik.imagekit.io/fbon0i47u/hawaii3.jpg', 'https://ik.imagekit.io/fbon0i47u/hawaii.png', 'Delta', 650, 'Hilton Waikiki', 900),
    (2, 'Amalfi Coast', 'Italy', 3950, 9, 'CET / CEST (UTC+1 / UTC+2)', 'May–June & September–October', 'Escape to the Amalfi Coast for breathtaking ocean views, colorful seaside towns, and classic Italian charm. Spend your days exploring picturesque villages, relaxing along the Mediterranean, enjoying fresh Italian cuisine, or taking a scenic boat ride along the coast.', 'https://ik.imagekit.io/fbon0i47u/italy.png', 'https://ik.imagekit.io/fbon0i47u/amlfi1.jpg', 'https://ik.imagekit.io/fbon0i47u/amalfi2.jpg', 'https://ik.imagekit.io/fbon0i47u/amalfi3.jpg', 'https://ik.imagekit.io/fbon0i47u/amalfi4.jpg', 'https://ik.imagekit.io/fbon0i47u/amalfi5.jpg', 'https://ik.imagekit.io/fbon0i47u/amalfi6.jpg', 'United', 1200, 'Hotel Marina Riviera', 1335),
    (3, 'Paris', 'France', 3650, 7, 'CET / CEST (UTC+1 / UTC+2)', 'April–May & September–October', 'Experience the magic of Paris with iconic landmarks, charming streets, and unforgettable French culture. Spend your days exploring museums, relaxing at sidewalk cafés, strolling along the Seine, or enjoying delicious pastries and classic French cuisine.', 'https://ik.imagekit.io/fbon0i47u/paris.png', 'https://ik.imagekit.io/fbon0i47u/paris1.jpg', 'https://ik.imagekit.io/fbon0i47u/paris2.jpg', 'https://ik.imagekit.io/fbon0i47u/paris3.jpg', 'https://ik.imagekit.io/fbon0i47u/paris4.jpg', 'https://ik.imagekit.io/fbon0i47u/paris5.jpg', 'https://ik.imagekit.io/fbon0i47u/paris6.jpg', 'Air France', 1050, 'Hotel Le Six', 1475),
    (4, 'Tokyo', 'Japan', 4200, 8, 'JST (UTC+9)', 'March–May & October–November', 'Discover Tokyo, where modern city life meets centuries of Japanese tradition. Spend your days exploring colorful neighborhoods, visiting historic temples, trying incredible local food, or taking in the bright lights and energy of the city.', 'https://ik.imagekit.io/fbon0i47u/japan.png', 'https://ik.imagekit.io/fbon0i47u/tokyo5.jpg', 'https://ik.imagekit.io/fbon0i47u/tokyo.jpg', 'https://ik.imagekit.io/fbon0i47u/tokyo1.jpg', 'https://ik.imagekit.io/fbon0i47u/tokyo2.jpg', 'https://ik.imagekit.io/fbon0i47u/tokyo3.jpg', 'https://ik.imagekit.io/fbon0i47u/tokyo4.jpeg', 'Japan Airlines', 1350, 'Shibuya Excel Hotel Tokyu', 1520),
    (5, 'Santorini', 'Greece', 3900, 7, 'EET / EEST (UTC+2 / UTC+3)', 'May–June & September–October', 'Escape to Santorini for stunning ocean views, whitewashed villages, and unforgettable sunsets. Spend your days exploring charming streets, relaxing on unique beaches, enjoying fresh Greek cuisine, or taking a scenic boat ride around the island.', 'https://ik.imagekit.io/fbon0i47u/greece.png', 'https://ik.imagekit.io/fbon0i47u/sant6.jpg', 'https://ik.imagekit.io/fbon0i47u/sant1.jpg', 'https://ik.imagekit.io/fbon0i47u/sant2.jpg', 'https://ik.imagekit.io/fbon0i47u/sant3.jpg', 'https://ik.imagekit.io/fbon0i47u/sant4.jpg', 'https://ik.imagekit.io/fbon0i47u/sant5.jpg', 'Delta', 1250, 'Aressana Spa Hotel & Suites', 1450),
    (6, 'Banff', 'Canada', 3200, 6, 'Mountain Time (UTC−7 / UTC−6)', 'June–September', 'Escape to Banff for breathtaking mountain views, turquoise lakes, and endless outdoor adventures. Spend your days hiking scenic trails, exploring Banff National Park, relaxing by the lake, or taking in the beauty of the Canadian Rockies.', 'https://ik.imagekit.io/fbon0i47u/banff.png', 'https://ik.imagekit.io/fbon0i47u/banff6.jpg', 'https://ik.imagekit.io/fbon0i47u/banff1.jpg', 'https://ik.imagekit.io/fbon0i47u/banff2.jpg', 'https://ik.imagekit.io/fbon0i47u/banff3.jpg', 'https://ik.imagekit.io/fbon0i47u/banff4.jpg', 'https://ik.imagekit.io/fbon0i47u/banff5.jpg', 'Air Canada', 650, 'Banff Caribou Lodge & Spa', 1380),
    (7, 'Bali', 'Indonesia', 3100, 9, 'WITA (UTC+8)', 'April–October', 'Escape to Bali for tropical beaches, lush landscapes, and rich island culture. Spend your days exploring beautiful temples, relaxing by the ocean, discovering waterfalls and rice terraces, or enjoying delicious local food and unforgettable sunsets.', 'https://ik.imagekit.io/fbon0i47u/bali.png', 'https://ik.imagekit.io/fbon0i47u/bali1.jpg', 'https://ik.imagekit.io/fbon0i47u/bali6.jpg', 'https://ik.imagekit.io/fbon0i47u/bali2.jpg', 'https://ik.imagekit.io/fbon0i47u/bali3.jpg', 'https://ik.imagekit.io/fbon0i47u/bali4.jpg', 'https://ik.imagekit.io/fbon0i47u/bali5.jpg', 'Singapore Airlines', 1400, 'Adiwana Resort Jembawan', 900),
    (8, 'New York City', NULL, 2850, 5, 'Eastern Time (UTC-5 / UTC-4)', 'April - June & September - November', 'Experience the energy of New York City with iconic landmarks, vibrant neighborhoods, and endless things to see and do. Spend your days exploring Central Park, visiting world-famous museums, catching a Broadway show, or discovering incredible restaurants and shops throughout the city.', 'https://ik.imagekit.io/fbon0i47u/newYork.png', 'https://ik.imagekit.io/fbon0i47u/newyork1.jpg', 'https://ik.imagekit.io/fbon0i47u/newyork2.jpg', 'https://ik.imagekit.io/fbon0i47u/newyork3.jpg', 'https://ik.imagekit.io/fbon0i47u/ny4.jpg', 'https://ik.imagekit.io/fbon0i47u/ny5.jpg', 'https://ik.imagekit.io/fbon0i47u/ny6.jpg', 'Delta', 450, 'Arlo Midtown', 1250);

INSERT INTO excursion (title, description, duration_hours, cost, destination_id)
VALUES
    ('Surfing', 'Catch the waves and experience Waikiki from the water with a guided surfing excursion perfect for beginners and experienced surfers alike. Learn the basics from a local instructor, then ride the iconic waves while taking in beautiful views of Diamond Head and the Waikiki coastline.', 2.5, 125, 1),
    ('Swimming with Turtles', 'Swim alongside Hawaiian green sea turtles in the crystal-clear waters off Waikiki on this unforgettable snorkeling adventure. Explore colorful marine life and enjoy an up-close look at one of Hawaii''s most beloved ocean residents.', 4, 215, 1),
    ('Sunset Boat Cruise', 'Cruise along the Waikiki coastline as the sun sets over the Pacific, with beautiful views of Diamond Head and the Honolulu skyline. Relax on the water and take in the warm island breeze and colorful Hawaiian sunset.', 2, 150, 1),
    ('Amalfi Coast Boat Tour', 'Cruise along the stunning Amalfi Coast and take in views of colorful cliffside villages, hidden coves, and sparkling Mediterranean waters. Stop for a swim and enjoy time exploring the beautiful coastline from the water.', 4, 150, 2),
    ('Path of the Gods Hike', 'Hike one of the Amalfi Coast''s most famous trails while enjoying breathtaking views of the Mediterranean Sea and surrounding mountains. Follow a local guide along scenic paths overlooking Positano and the coastal villages below.', 3.5, 75, 2),
    ('Italian Cooking Class', 'Learn how to prepare traditional Italian dishes during a hands-on cooking class with a local chef. Make fresh pasta and classic regional favorites before sitting down to enjoy the meal you created.', 3, 110, 2),
    ('Seine River Dinner Cruise', 'Cruise along the Seine River while taking in beautiful views of Paris landmarks including the Eiffel Tower, Notre-Dame, and the Louvre. Enjoy a French dinner on board as the city lights up around you.', 2.5, 135, 3),
    ('Versailles Palace & Gardens Tour', 'Spend the day exploring the magnificent Palace of Versailles and its famous gardens with a guided tour. Walk through the Hall of Mirrors, learn about French royal history, and enjoy time wandering through the beautifully landscaped grounds.', 6, 120, 3),
    ('Montmartre Food Tour', 'Explore the charming streets of Montmartre while sampling classic French favorites from local bakeries, cafés, and specialty shops. Taste fresh pastries, cheeses, chocolates, and other Parisian treats while learning about the history of the neighborhood.', 3, 95, 3),
    ('Mount Fuji Day Trip', 'Escape Tokyo for a day and experience the incredible scenery surrounding Mount Fuji. Visit scenic viewpoints, explore the nearby lakes, and take in unforgettable views of Japan''s most famous mountain.', 10, 120, 4),
    ('Tokyo Food Tour', 'Explore Tokyo''s exciting food scene with a guided tour through local neighborhoods and hidden restaurants. Sample favorites like sushi, ramen, yakitori, and traditional Japanese sweets along the way.', 3, 105, 4),
    ('Traditional Tea Ceremony', 'Experience an authentic Japanese tea ceremony and learn about the traditions behind preparing and serving matcha. Enjoy traditional Japanese sweets while discovering the history and etiquette of this centuries-old practice.', 1.5, 65, 4),
    ('Santorini Sunset Catamaran Cruise', 'Sail around the beautiful coastline of Santorini aboard a catamaran while enjoying views of the island''s dramatic cliffs and whitewashed villages. Swim in the Aegean Sea before watching the famous Santorini sunset from the water.', 5, 145, 5),
    ('Santorini Wine Tasting Tour', 'Visit local wineries and discover the unique wines produced from grapes grown in Santorini''s volcanic soil. Sample several Greek wines while learning about the island''s winemaking traditions and enjoying beautiful vineyard views.', 4, 110, 5),
    ('Volcano & Hot Springs Tour', 'Take a boat to Santorini''s volcanic islands and hike across the dramatic volcanic landscape. After exploring the crater, cool off with a swim in the naturally warm waters of the nearby hot springs.', 6, 75, 5),
    ('Lake Louise & Moraine Lake Tour', 'Spend the day exploring two of Banff National Park''s most breathtaking alpine lakes. Take in the turquoise waters, towering mountain peaks, and scenic walking trails surrounding Lake Louise and Moraine Lake.', 6, 110, 6),
    ('Banff Gondola', 'Ride the Banff Gondola to the top of Sulphur Mountain for incredible panoramic views of the Canadian Rockies. Explore the mountaintop boardwalk and observation decks while taking in the surrounding mountain scenery.', 2.5, 65, 6),
    ('Kananaskis River Rafting', 'Experience the Canadian Rockies from the water on an exciting guided rafting adventure along the Kananaskis River. Navigate fun rapids while surrounded by forests, mountain peaks, and beautiful wilderness scenery.', 4, 125, 6),
    ('Ubud Temples & Rice Terraces Tour', 'Explore the cultural heart of Bali with visits to beautiful temples, traditional villages, and the famous Tegallalang Rice Terraces. Take in the lush scenery while learning about Balinese culture and traditions from a local guide.', 8, 75, 7),
    ('Mount Batur Sunrise Hike', 'Start your morning with a guided hike to the summit of Mount Batur before sunrise. Watch the sun rise over Bali''s mountains and Lake Batur before making your way back down the volcano.', 6, 65, 7),
    ('Nusa Penida Island Tour', 'Take a boat to Nusa Penida and spend the day exploring dramatic cliffs, turquoise water, and beautiful beaches. Visit famous spots like Kelingking Beach and Crystal Bay with plenty of opportunities for amazing photos.', 10, 115, 7),
    ('Statue of Liberty & Ellis Island Tour', 'Take a ferry across New York Harbor to visit the Statue of Liberty and Ellis Island. Explore two of the city''s most famous landmarks while learning about their history and enjoying views of the Manhattan skyline.', 4.5, 65, 8),
    ('Broadway Show', 'Experience the excitement of New York City''s Theater District with an evening Broadway performance. Enjoy world-class acting, music, and entertainment in one of the city''s iconic theaters.', 2.5, 175, 8),
    ('New York Food & Neighborhood Tour', 'Explore some of Manhattan''s most famous neighborhoods while sampling classic New York favorites along the way. Try pizza, bagels, and other local specialties while discovering hidden spots and learning about the city''s history.', 3, 90, 8);


INSERT INTO packing_list (name)
VALUES
    ('Summer Pack'),
    ('Winter Pack'),
    ('Essentials Pack');


INSERT INTO packing_item (name, category, packing_list_id)
VALUES
    ('Sunscreen', 'Toiletries', 1),
    ('Swimsuit', 'Clothing', 1),
    ('Sunglasses', 'Essentials', 1),
    ('Shorts', 'Clothing', 1),
    ('T-Shirts', 'Clothing', 1),
    ('Sandals', 'Clothing', 1),
    ('Beach Towel', 'Other', 1);


INSERT INTO packing_item (name, category, packing_list_id)
VALUES
    ('Winter Coat', 'Clothing', 2),
    ('Gloves', 'Clothing', 2),
    ('Warm Socks', 'Clothing', 2),
    ('Sweaters', 'Clothing', 2),
    ('Winter Boots', 'Clothing', 2),
    ('Scarf', 'Clothing', 2),
    ('Hand Warmers', 'Other', 2);


INSERT INTO packing_item (name, category, packing_list_id)
VALUES
    ('Passport', 'Essentials', 3),
    ('Wallet', 'Essentials', 3),
    ('Phone Charger', 'Electronics', 3),
    ('Toothbrush', 'Toiletries', 3),
    ('Toothpaste', 'Toiletries', 3),
    ('Deodorant', 'Toiletries', 3),
    ('Headphones', 'Electronics', 3),
    ('Medications', 'Essentials', 3);

COMMIT;
