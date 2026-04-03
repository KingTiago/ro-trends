"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, LayoutGrid, Ghost, Rocket, Trophy, BrainCircuit, Dna, Swords, Car, Building2, Wand2, Calculator, Puzzle, Palette, Coffee, Map, Eye } from 'lucide-react';

// --- DATABASE COMPLETA (1.500 JOGOS) ---
const CATEGORIES_DATA = [
  { id: 1, name: "Horror & Sobrevivência", icon: "💀", theme: "horror", startId: 1, games: ["Doors", "Evade", "Piggy", "The Mimic", "Apeirophobia", "Panik", "Pressure", "Short Creepy Stories", "Forgotten Memories", "The Rake", "SCP-3008", "Insistence", "Imagine", "Geisha", "The Baby in Yellow", "Granny", "Slender", "Alone in a Dark House", "Dead Silence", "The Mirror", "FNAF: SB", "Poppy Playtime", "Rainbow Friends", "Project Playtime", "Choo-Choo Charles", "Garten of Banban", "Amanda the Adventurer", "Bendy and the Ink Machine", "Tattletail", "Hello Neighbor", "Baldi's Basics", "Ice Scream", "Evil Nun", "Mr. Meat", "Specimen Zero", "Horror Portals", "The Backrooms", "Level 0", "The Elevator", "Stay Awake", "Dont Blink", "The Intruder", "The Watcher", "Observation Duty", "Phasmophobia", "Ghost Hunter", "Demonologist", "Spectral", "Exorcist", "Nun Massacre", "Night Shift", "Fears to Fathom", "Iron Lung", "Faith", "The Mortuary Assistant", "Skinamarink", "Terrifier", "Smile Dog", "Jeff the Killer", "Sonic.exe", "Momo", "Siren Head", "Cartoon Cat", "Bridge Worm", "Long Horse", "God of Roadkill", "The Nun", "The Conjuring", "Annabelle", "Insidious", "Sinister", "Ouija", "Spirit Board", "Seance", "Ritual"] },
  { id: 2, name: "Simuladores Clássicos", icon: "🚜", theme: "sim", startId: 76, games: ["Bee Swarm Simulator", "Pet Simulator 99", "Strongman Simulator", "Weight Lifting Simulator", "Eating Simulator", "Clicker Simulator", "Mining Simulator 2", "Bubble Gum Simulator", "Speed Run Simulator", "Power Fighting Simulator", "Anime Fighting Simulator", "Slayer Simulator", "Ninja Legends", "Saber Simulator", "Warrior Simulator", "Sword Simulator", "Archery Simulator", "Gun Simulator", "Vehicle Simulator", "Driving Simulator", "Truck Simulator", "Bus Simulator", "Train Simulator", "Pilot Training", "Flight Simulator", "Boat Simulator", "Ship Simulator", "Submarine Simulator", "Yacht Simulator", "Billionaire Simulator", "Rich Life Simulator", "Poor to Rich", "Beggar Simulator", "Job Simulator", "Work at a Pizza Place", "Fast Food Simulator", "Restaurant Simulator", "Cooking Simulator", "Baking Simulator", "Coffee Simulator", "Barista Simulator", "Hotel Simulator", "Resort Simulator", "Hospital Simulator", "Doctor Simulator", "Dentist Simulator", "Vet Simulator", "Pet Shop Simulator", "Zoo Simulator", "Aquarium Simulator", "Museum Simulator", "Art Gallery Simulator", "Library Simulator", "School Simulator", "University Simulator", "Office Simulator", "Construction Simulator", "Builder Simulator", "Demolition Simulator", "Fixer Upper", "House Designer", "Garden Simulator", "Farming Simulator", "Ranch Simulator", "Lumberjack Simulator", "Fisherman Simulator", "Hunter Simulator", "Camping Simulator", "Hiking Simulator", "Climbing Simulator", "Parkour Simulator", "Gym Simulator", "Workout Simulator"] },
  { id: 3, name: "Obbys & Plataforma", icon: "🏁", theme: "obby", startId: 151, games: ["Tower of Hell", "Mega Fun Obby", "Escape the Carnival", "The Impossible Obby", "Difficulty Chart Obby", "Obby But You're a Ball", "Bike Obby", "Bird Obby", "Speed Run 4", "Flood Escape 2", "Super Bomb Survival", "Plates of Fate", "The Floor is Lava", "Natural Disaster Survival", "Acid Rain Survival", "Black Hole Survival", "Tsunami Survival", "Tornado Survival", "Earthquake Survival", "Volcano Survival", "Meteor Survival", "Lightning Survival", "Blizzard Survival", "Sandstorm Survival", "Fog Survival", "Darkness Survival", "Gravity Shift Obby", "Wall Run Obby", "Parkour Run", "Ninja Obby", "Samurai Obby", "Pirate Obby", "Space Obby", "Mars Obby", "Moon Obby", "Galaxy Obby", "Star Obby", "Sun Obby", "Black Hole Obby", "Nebula Obby", "Alien Obby", "UFO Obby", "Robot Obby", "Cyberpunk Obby", "Future Obby", "Steampunk Obby", "Clockwork Obby", "Mechanical Obby", "Industrial Obby", "Factory Obby", "Warehouse Obby", "Office Obby", "School Obby", "Library Obby", "Museum Obby", "Art Obby", "Music Obby", "Dance Obby", "Sport Obby", "Soccer Obby", "Basketball Obby", "Tennis Obby", "Golf Obby", "Bowling Obby", "Swimming Obby", "Diving Obby", "Surfing Obby", "Skiing Obby", "Snowboard Obby", "Sled Obby", "Ice Obby", "Fire Obby", "Water Obby", "Air Obby", "Earth Obby"] },
  { id: 4, name: "RPG & Anime", icon: "🔮", theme: "anime", startId: 226, games: ["Blox Fruits", "Anime Adventures", "All Star Tower Defense", "Shindo Life", "King Legacy", "Grand Piece Online", "Fruits Battlegrounds", "Peroxide", "Type Soul", "Deepwoken", "Arcane Odyssey", "Vesteria", "World // Zero", "Dungeon Quest", "Loomian Legacy", "Doodle World", "Pet Simulator X", "Adopt Me!", "Brookhaven", "Livetopia", "MeepCity", "Welcome to Bloxburg", "Royale High", "Crown Academy", "Everdream", "Fairies & Mermaids", "Mermaid Life", "Warrior Cats", "Wings of Fire", "Dragons of Etheria", "Creatures of Sonaria", "Dragon Adventures", "Horse Life", "Wild Horse Islands", "Griffin's Destiny", "Wolf Pack", "Animal Kingdom", "Lion King RP", "Dinosaur Simulator", "Prior Extinction", "Era of Terror", "Cenozoic Survival", "Prehistoric World", "Ice Age RP", "Mammoth Survival", "Saber Tooth Quest", "Caveman Life", "Stone Age RPG", "Ancient World", "Egyptian Myth", "Greek Gods", "Roman Empire", "Viking Saga", "Medieval Lands", "Knight Simulator", "Castle Life", "Kingdom Guard", "Empire Builder", "Conqueror 3", "Rise of Nations", "Iron Order", "World Conquest", "Diplomacy", "Risk", "Strategy Tycoon", "Military Tycoon", "War Simulator", "Tank Warfare", "Naval Battle", "Air Force", "Space War", "Star Wars RP", "Jedi Academy", "Sith Lord", "Star Trek", "Galaxy RP"] },
  { id: 5, name: "Tiro & FPS", icon: "🔫", theme: "combat", startId: 301, games: ["Phantom Forces", "Arsenal", "Bad Business", "Frontlines", "Energy Assault", "Recoil", "Operation Scorpion", "Unit 1968", "Deadline", "Rolling Thunder", "War Simulator", "Tank Warfare", "Armored Patrol", "Trench Warfare", "Plastic Soldiers", "Combat Simulation", "Standard Issue", "Aimblox", "Aim Lab", "Polybattle 2", "Island Wars", "Base Wars", "No-Scope Sniping", "Sniper Simulator", "Headshot Clicker", "Gun Factory Tycoon", "Military Combat Tycoon", "Zombie Uprising", "Zombie Attack", "All of Us Are Dead", "Undead Coming", "State of Decay", "Michael's Zombies", "Project Lazarus", "Bloodfest", "Those Who Remain", "Left 4 Survival", "Recoil Prime", "Kinetic Code", "Zero Hour", "Blackout", "Frontlines: BFV", "Resurrections", "Infection", "Containment Breach", "SCP: Site-19", "SCP: SL", "Site-76", "Breach", "Breach & Clear", "Global Offensive", "Counter Blox", "Rush Point", "Typical Colors 2", "Team Fortress", "Valox", "Riot", "Point Blank", "Combat Training", "Gun Game", "Randomizer", "Item Asylum", "Infinite Welfare", "Theory of Everything", "Super Strike Battle", "Battle Karts", "Destruction Simulator", "Rocket Tester", "Space Sailors", "Starship Simulator", "Galaxy", "Orbit", "Solar System Exploration", "Apollo 11"] },
  { id: 6, name: "Carros & Voo", icon: "🏎️", theme: "velocity", startId: 376, games: ["Driving Simulator", "Vehicle Tycoon", "Car Crushers 2", "Destruction Derby", "Crash Test", "BeamDrive", "Offroad Legends", "Muddy Beatz", "4x4 Off-Road", "Monster Truck Simulator", "Hot Wheels Racing", "Track Mania", "Formula 1 2026", "Project Trackday", "Midnight Racing", "Drift Paradise 2", "Touge Drift", "Initial D: Peak", "Street Racing", "Highway Syndicate", "Car Show Simulator", "Dealership World", "Gas Station Tycoon", "Truck Simulator", "Euro Truck", "Garbage Truck Simulator", "Bus Simulator", "Taxi Tycoon", "Flight Simulator", "Pilot Training", "Air Force Simulator", "Plane Crazy", "Build a Plane", "Skybound", "Aerowolf", "Neo-Warfare X", "Warships", "Titanic Survival", "Sinking Ship Simulator", "Cruise Ship Tycoon", "Submarine Simulator", "Iron Sights", "Battleship Tycoon", "Port Tycoon", "Yacht Tycoon", "Motorbike Simulator", "Dirt Bike Racing", "Biker Life", "Bicycle Simulator", "BMX Trials", "Skateboard Park", "Tony Hawk Roblox", "Skate Park", "Longboard Racing", "Scooter Tycoon", "Hoverboard Simulator", "Jetpack Simulator", "Parachute Simulator", "Wingsuit Flight", "Red Bull Air Race"] },
  { id: 7, name: "Tycoons & Gestão", icon: "🏗️", theme: "corporate", startId: 451, games: ["Retail Tycoon", "Mall Tycoon 2", "Cinema Tycoon", "Movie Studio Tycoon", "YouTuber Simulator", "Twitch Simulator", "PC Creator", "Hacker Tycoon", "Game Store Tycoon", "Game Dev Life", "My Supermarket", "My Store", "Fast Food Tycoon", "Pizza Tycoon", "Burger House", "Sushi Shop", "Ramen Simulator", "Taco Shop", "Coffee Tycoon", "Starbucks Simulator", "Hotel Tycoon", "Resort Tycoon", "Island Resort", "Water Park Simulator", "Zoo Tycoon 2", "Pet Zoo", "Aquarium Tycoon", "Fish Tank Simulator", "Dinosaur Zoo", "Jurassic Tycoon", "Dragon Tycoon", "Superhero Tycoon 2", "Marvel vs DC Tycoon", "Ninja Tycoon", "Samurai Tycoon", "Viking Tycoon", "Knight Tycoon", "Castle Tycoon", "Kingdom Life", "Medieval Tycoon", "Egyptian Tycoon", "Pyramid Tycoon", "Mars Colony Tycoon", "Space Tycoon", "Moon Base", "Rocket Tycoon", "Alien Tycoon", "Area 51 Tycoon", "Laboratory Tycoon", "Science Simulator", "Chemist Tycoon", "Hospital Tycoon", "Dental Tycoon", "Pharmacy Simulator", "Vet Clinic", "Fire Station Tycoon", "Police Station Tycoon", "Prison Life 2", "Jailbreak Tycoon", "Bank Robbery Simulator", "Thief Simulator", "Steal Everything", "Robber Tycoon", "Rich Life Simulator", "Luxury Home Tycoon"] },
  { id: 8, name: "Místico & Fantasia", icon: "🎭", theme: "fantasy", startId: 526, games: ["Warrior Cats", "Wings of Fire", "Dragons of Etheria", "Griffin's Destiny", "Pegasus World", "Unicorn Land", "Mermaid Life", "Sirena Simulator", "Atlantis RP", "Deep Sea RP", "Subnautica", "Desert Survival", "Arctic RP", "Winter Wonderland", "Forest Life", "Jungle Survival", "Island Life", "Moana RP", "Pirate Life", "Sea of Thieves", "Grand Pirate", "One Piece RP", "Naruto RP", "Shinobi Life", "Boruto Era", "Dragon Ball RP", "Saiyan World", "Bleach RP", "Soul Reaper Academy", "Fairy Tail RP", "Magic Academy", "Wizard World", "Harry Potter RP", "Spellbound", "Potion Simulator", "Alchemist RP", "Middle Earth RP", "Lord of the Rings", "Hobbit Life", "Dwarf Tycoon", "Elf Life", "Fairy World", "Pixie Hollow", "Bug Life", "Bee Life", "Ant Life", "Colony Simulator", "Kingdom of Ants", "Spider Simulator", "Insect World", "Animal Kingdom", "Lion King RP", "Savanna Life", "Wolf Pack", "Fox Life", "Rabbit Simulator", "Farm Life", "Harvest Moon", "Stardew", "Ranch Simulator", "Cowboy RP", "Wild West", "Westbound", "The Streets", "Ohio", "Florida RP", "London RP", "Paris RP", "Tokyo RP", "Seoul RP"] },
  { id: 9, name: "RNG & Clickers", icon: "📈", theme: "rng", startId: 601, games: ["Sol's RNG", "Aura RNG", "Lucky Block Simulator", "RNG Legends", "Dice Simulator", "Spin for UGC", "Rolling Simulator", "Card RNG", "Anime RNG", "Blade Ball RNG", "Clicker Life", "Tapping Legends X", "Tapping Simulator", "Rebirth Champions X", "Race Clicker", "Anime Clicker Fight", "Clicker Party", "Button Simulator", "Push the Button", "Infinite Button Presser", "Mystery Box Simulator", "Case Clicker", "Case Opener", "Unboxing Simulator", "Egg Simulator", "Hatching Simulator", "Pet Catching RNG", "Fishing RNG", "Treasure RNG", "Gem Simulator", "Crystal Clicker", "Mining RNG", "Galaxy RNG", "Celestial RNG", "Spirit RNG", "Demon RNG", "Angel RNG", "Mythic RNG", "Exotic RNG", "Rare Finder", "Shiny Hunter", "Shiny Simulator", "Golden RNG", "Rainbow Clicker", "Pixel Clicker", "Crafting RNG", "Material Clicker", "Block RNG", "Cube Simulator", "Grid Clicker", "Tile RNG", "Color RNG", "Neon Clicker", "Glow Simulator", "Particle RNG", "Effect Simulator", "Aura Craft", "Aura Battle", "Power RNG", "Ability Clicker", "Skill RNG", "Mastery Simulator", "Level Up RNG", "XP Clicker", "Rank Simulator", "Prestige RNG", "Rebirth Clicker", "Multiplier Simulator", "Coin RNG", "Money Clicker", "Wealth Simulator", "Billionaire RNG", "Tycoon Clicker"] },
  { id: 10, name: "Estratégia & Lógica", icon: "🧩", theme: "strategy", startId: 676, games: ["Tower Defense Simulator", "Tower Blitz", "Anime Last Stand", "Toilet Tower Defense", "Skibi Defense", "Multiverse Tower Defense", "Ultra Tower Defense", "Bloons Roblox", "Plant vs Undead", "Castle Defense", "Kingdom Guard", "Frontier Defense", "Strategy Tycoon", "Risk Roblox", "Conquerors 3", "Rise of Nations", "Iron Order", "Nations of Robloxia", "World Conquest", "Empire Builder", "Civilization Roblox", "City Skylines Roblox", "Mini Cities 2", "Tiny Town", "Build to Survive", "Creeper Chaos", "Disaster Defense", "Logic Puzzles", "Escape Room", "Mystery Hotel", "Detective Simulator", "Clue Roblox", "Murder Mystery X", "Identity V", "Among Us", "Impostor", "Crewmate Simulator", "Hidden Object Hunter", "Find the Markers", "Find the Pandas", "Find the Buttons", "Find the Badges", "Badge Hunter", "Difficulty Chart", "Obby Ball", "Obby Bike", "Obby Bird", "Physics Puzzle", "Gravity Shift", "Portals", "Glass Bridge", "Squid Game", "Red Light Green Light", "Honeycomb Challenge", "Marble Run", "Domino Falls", "Rubiks Cube", "Chess Roblox", "Checkers", "Connect 4", "Battleship Strategy", "Card Battles", "Uno Roblox", "Poker Roblox"] },
  { id: 11, name: "Luta & Arenas", icon: "⚔️", theme: "arena", startId: 751, games: ["Combat Warriors", "Bloodlines", "Mortem Metallum", "Be A Parkour Ninja", "Ninja Animation", "Katana Man", "Sword Blox Online", "Swordburst 2", "Kenshi", "Samurai Simulator", "Knight Arena", "Gladiator Simulator", "Roman Empire", "Viking Arena", "Spartan Battle", "Middle Ages", "Fist of Fury", "Boxing Simulator 2", "MMA Legends", "UFC Roblox", "WWE Roblox", "Wrestling Tycoon", "Sumo Simulator", "Karate Kid", "Kung Fu Masters", "Shaolin Temple", "Ninja City", "Parkour Tag", "Tag Simulator", "Freeze Tag", "Infection Tag", "Hide and Seek Extreme", "Prop Hunt", "Object Hunt", "Blox Hunt", "Hide and Seek Transform", "Monster Hunt", "Ghost Hunter", "Exorcist Simulator", "Spirit Hunter", "Demon Blade", "Katana Legends", "Blade Ball", "Death Ball", "Dodgeball Simulator", "Super Strike Battle", "Speed Run V", "Obby Squad", "Wipeout", "Fall Guys", "Stumble Guys", "Ragdoll Engine", "Ragdoll Universe", "Ragdoll Royale", "Ragdoll Physics", "Human Fall Flat", "Noob vs Pro Battle", "Noob Army Tycoon", "Military Simulator", "Army Training", "Border Simulator", "Papers Please", "Passport Control", "Customs Simulator", "Prison Escape"] },
  { id: 12, name: "Arte & Música", icon: "🎨", theme: "arts", startId: 826, games: ["Starving Artists", "Pass the Pen", "Draw It", "Free Draw 2", "Spray Paint", "Graffitti Simulator", "Art Gallery", "Museum Tycoon", "Music Maker", "Piano Simulator", "Guitar Hero", "Rhythm City", "RoBeats", "Funky Friday", "Monday Night Monster", "Dance Off", "Dance Simulator", "Cheerleading Simulator", "Gymnastics World", "Ballet Simulator", "Ice Skating", "Winter Sports", "Ski Resort", "Snowboard Pro", "Skate Park", "Scooter Park", "Bike Stunt", "Motorcross", "Fashion Show", "Top Model", "Runway", "Makeup Artist", "Hair Salon", "Barber Shop", "Tattoo Shop", "Piercing Studio", "Jewelry Tycoon", "Watch Tycoon", "Sneaker Resell Tycoon", "Clothing Store Tycoon", "Boutique Simulator", "Shopping Center", "Grocery Store", "Supermarket Simulator", "Cashier Simulator", "Stocker Simulator", "Delivery Man", "Post Office Simulator", "Mailman", "Garbage Collector", "Street Sweeper", "Plumber Simulator", "Electrician Simulator", "Construction Worker", "Crane Simulator", "Excavator Simulator", "Forklift Simulator", "Warehouse Simulator", "Factory Simulator", "Worker Tycoon"] },
  { id: 13, name: "Memes & Brainrot", icon: "🧠", theme: "chaos", startId: 901, games: ["Skibidi Toilet Siege", "Grimace Shake Escape", "Ohio Simulator", "Only Up", "Capybara Clicker", "Raise a Floppa", "Rizz Simulator", "Mewing RNG", "Looksmaxxing Simulator", "Sigma Battle Royale", "Gigachad Tycoon", "Smurf Cat Quest", "Banana Cat Escape", "Maxwell the Cat", "Ugandan Knuckles", "Shrek's Swamp", "SpongeBob Horror", "Patrick's Revenge", "Backrooms: Skibidi", "Talking Ben", "SpeedShowdown", "Kai Cenat Room", "Fanum Tax Simulator", "Gyatt Clicker", "Brainrot Tycoon", "Alpha Wolf Simulator", "Skibidi Defense", "Toilet TD", "Camera Man", "Speaker Man Battle", "TV Man Quest", "G-Man Survival", "Doge Clicker", "Cheems Simulator", "Walter White Tycoon", "Breaking Bad", "Better Call Saul", "Wednesday Dance", "Among Us Meme", "Sus Simulator", "Impostor Brainrot", "Poppy Playtime Meme", "Blue Smurf Cat", "Pizza Tower", "Peppino Simulator", "Burger King Foot Lettuce", "Big Mac Tycoon", "McDonalds vs BK", "Subway Surfers", "Temple Run Meme", "Angry Birds", "Flappy Bird", "Doodle Jump", "Fruit Ninja", "Jetpack Joyride", "Minion Rush", "Despicable Me Tycoon", "Skibidi Survival", "Toilet Simulator", "Plunger Man", "The Rock Simulator", "Eyebrow Raise Tycoon", "Bing Chilling Simulator", "Social Credit Simulator"] },
  { id: 14, name: "Sci-Fi & Espaço", icon: "🌌", theme: "space", startId: 976, games: ["Starship Simulator", "Galaxy", "Orbit", "Solar System Exploration", "Apollo 11", "Moon Base Tycoon", "Mars Colony", "Space Sailors", "Interstellar Journey", "Black Hole Simulator", "Supernova RNG", "Star Wars Battle", "Jedi Academy", "Sith Lord", "Clone Wars", "Star Trek Online", "U.S.S. Enterprise", "Nebula Station", "Alien Isolation", "Area 51 Survival", "UFO Abduction", "Xenomorph Hunter", "Cyberpunk City", "Neon District", "Android Life", "Robot Tycoon", "Iron Man Simulator", "Avengers Tower", "Marvel Multiverse", "Spider-Verse", "Portal Tech", "Gravity Gun Simulator", "Time Travel", "Back to the Future", "Steampunk City", "Clockwork Tycoon", "Gear Land", "Mechanical World", "Dystopian Future RP", "The Wall", "Underground Bunker", "Vault Dweller", "Fallout Roblox", "Nuclear Winter", "Radiation Island", "Post-Apocalyptic Tycoon", "Scrap Metal Simulator", "Mad Max", "Desert Raider", "Cyber-Blade", "Laser Tag Pro", "Plasma Simulator", "Infinite Energy Tycoon", "Reactor Core Simulator", "Meltdown Survival", "Fusion Lab", "Particle Accelerator", "Quantum Physics", "Multiverse Traveler", "Dimension Jumper", "Matrix", "Simulation Within A Simulation", "VR World", "Digital Life", "Metaverse Explorer", "Virtual Reality Tycoon"] },
  { id: 15, name: "Desportos & Arena", icon: "🏆", theme: "championship", startId: 1051, games: ["Football Fusion", "TPS Soccer", "Goalkeeper Sim", "Basketball Legends", "Hoopz", "NBA Phenom", "Dunking Simulator", "Touchdown Sim", "Football Universe", "Rugby Roblox", "Cricket Legends", "Tennis Champions", "Table Tennis Tycoon", "Badminton Simulator", "Golf Simulator", "Mini Golf World", "Billiard Tycoon", "Pool Club", "Bowling Simulator", "UFC Simulator", "Boxing Beta", "Karate Training", "Sumo Battle", "Olympic Games", "Track & Field", "Sprinting Simulator", "Long Jump Legends", "Swimming Simulator", "Diving World", "Gymnastics Ribbons", "Ballet Studio", "Wrestling Empire", "Skate Park 2", "Snowboard Masters", "Skiing Simulator", "Surfing", "Kitesurf Simulator", "Windsurf World", "Sailing Simulator", "Horse Racing", "Equestrian Life", "Polo Simulator", "Archery Legends", "Shooting Range", "Clay Pigeon", "Fishing Simulator", "Hunting Season", "Camping Simulator", "Hiking Simulator", "Rock Climbing", "Everest Climbing", "Paragliding", "Skydiving Simulator", "Bungee Jump", "Trampoline Park", "Parkour Run", "Ninja Warrior", "Wipeout Challenge", "Takeshis Castle", "Fall Guys", "Stumble Guys", "Dodgeball Champions", "Laser Tag Arena", "Paintball World"] },
  { id: 16, name: "Relax & Hangout", icon: "🍦", theme: "zen", startId: 1126, games: ["Warm Isolation", "Quiet Space", "Rainy Day Hangout", "Coffee Shop", "Library of Dreamers", "Zen Garden", "Meditation Room", "Lofi Beats Station", "Study With Me", "Cozy Home", "Mountain Cabin", "Beach Vibes", "Star Gazing", "Bonfire Stories", "Camping Trip", "Summer Vacation", "Winter Lodge", "Spring Meadow", "Autumn Walk", "Flower Picking", "Butterfly Catcher", "Bird Watching", "Petting Zoo", "Adopt a Pet", "Cat Cafe", "Dog Park", "Animal Sanctuary", "Slime Rancher", "Island Hopping", "Boat Trip", "Cruise Ship Relax", "Submarine Tour", "Train Ride", "Bus Journey", "Flight Experience", "Hot Air Balloon", "Paragliding", "Cloud Surfing", "Dream World", "Lucid Dream", "Astral Projection", "Mindfulness", "Yoga Studio", "Spa Day", "Bath House", "Pool Side Chill", "Water Park", "Aquarium Visit", "Zoo Walk", "Museum Tour", "Art Class", "Pottery Simulator", "Knitting Tycoon", "Baking Simulator", "Pastry Shop", "Ice Cream Parlor", "Candy Shop", "Fruit Stall", "Market Day", "Village Life", "Small Town RP", "Old City Walk", "Paris Cafe", "Tokyo Night Hangout", "Seoul Street Food"] },
  { id: 17, name: "Mundos Abertos", icon: "🗺️", theme: "explorer", startId: 1201, games: ["Arcane Odyssey", "Deepwoken", "Rogue Lineage", "Vesteria", "World // Zero", "Elden Blox", "Tears of the Kingdom", "Zelda", "Genshin", "Grand Quest Online", "Project XL", "All Star Adventures", "Islands", "Skyblock", "Survival Island", "Stranded Deep", "The Forest", "Rust", "Unturned", "Apocalypse Rising 2", "Dead Mist 2", "Zombie Stories", "Survival Game", "Kingdom Life II", "Medieval Lands", "Ancient World RP", "Greek Myth", "Roman Empire", "Egyptian Desert", "Mayan Ruins", "Indiana Jones", "Tomb Raider", "Uncharted Explorer", "National Geographic", "Arctic Survival", "Everest Simulation", "Mountain Climbing", "Paragliding", "Wingsuit Flight", "Airborne", "Pilot Training World", "Sailor's World", "Sea of Thieves", "Pirate Kingdom", "Grand Piece Online", "Haze Piece", "Fruit Battlegrounds", "Anime Adventures", "Blox Fruits", "King Legacy", "Shindo Life", "Naruto Open World", "Dragon Ball Z RPG", "Pokemon Brick Bronze", "Loomian Legacy", "Doodle World", "Creatures of Sonaria", "Dragon Adventures", "Horse Life", "Animal Simulator", "Wild Horse Islands", "Griffin's Destiny", "Warrior Cats", "Wolves Life", "Feather Family", "Dinosaur Simulator", "Prior Extinction"] },
  { id: 18, name: "Sobrenatural", icon: "👻", theme: "paranormal", startId: 1276, games: ["Phasmophobia", "Specter", "Ghost Simulator", "Ghost Hunter", "Paranormal Investigation", "Haunted House Survival", "The Rake", "SCP-087", "SCP-3008", "SCP: Site-19", "Area 51 Survival", "Alien Isolation", "Backrooms: Lost Tape", "Backrooms: Level 0", "Entity 666", "The Mimic 1", "The Mimic 2", "The Mimic: Jealousy", "Forgotten Memories", "FNAF Security Breach", "FNAF: Sister Location", "Aftons Nightmare", "Pizzeria Simulator", "Granny", "Evil Nun", "Baldis Basics", "Ice Scream", "Slender: 8 Pages", "Slenderman Simulator", "Creepypasta Battle", "Jeff the Killer", "Sonic.exe World", "Ben Drowned", "Smile Dog", "Laughing Jack", "Eyeless Jack", "Momo Challenge", "Siren Head Survival", "Cartoon Cat", "Bridge Worm", "Long Horse", "God of Roadkill", "Nursery", "Baby in Yellow", "Alone in a Dark House", "Dead Silence", "The Mirror", "Lights Out", "Don't Blink", "Stay Awake", "Insomnia", "Sleep Paralysis", "Lucid Dream", "Nightmare World", "Demon Soul", "Exorcist Simulator", "Nun Massacre", "The Conjuring", "Annabelle Quest", "Ouija Simulator", "Spirit Board", "Seance", "Ritual Hunter", "Cult Simulator", "Shadow People"] },
  { id: 19, name: "Futuro & Misc", icon: "🚀", theme: "future", startId: 1351, games: ["Roblox Connect", "Avatar Customizer", "UGC World", "Catalog Avatar Creator", "Clothing Design", "Animation Mocap", "Face Tracking", "Voice Chat Hangout", "Spatial Audio", "VR Hands", "Virtual Reality World", "Metaverse Mall", "Digital Twin City", "Smart City", "AI Assistant", "Robot Lab", "Future Tycoon 2026", "Next Gen Obby", "Unreal Graphics", "RTX Roblox", "Physics Playground", "Destruction Physics 2", "Liquid Simulator", "Fire Simulation", "Weather System", "Day/Night Cycle", "Survival 3000", "Cyberworld", "Neon Knight", "Pulse Arena", "Synthwave Racing", "Retro Future", "Vaporwave Chill", "The Void", "White Space", "Infinite Stairs", "Longest Slide", "Glass Bridge 2", "Squid Game v2", "MrBeast Challenge", "Youtuber Battles", "Streamer Life", "Internet Cafe", "Gaming Room Tycoon", "E-Sports Arena", "Tournament Hub", "Clan Wars", "Group Recruiting", "Trade Resort", "Limiteds Simulator", "Robux Tycoon", "Rich Life 2", "Billionaire Mansion", "Yacht Life", "Private Jet", "World Travel", "Passport Control", "Airport Tycoon 2026", "Space Station RP", "Mars Base One", "Interstellar Explorer", "Deep Sea Lab", "Underground Civilization", "Hidden Society", "The End of Roblox"] },
];

// --- TEMAS ---
const THEMES = {
  horror: { bg: "bg-[#050000]", accent: "text-red-500", border: "border-red-900/30", glow: "shadow-red-500/20", icon: <Ghost size={18}/> },
  sim: { bg: "bg-[#000505]", accent: "text-cyan-400", border: "border-cyan-900/30", glow: "shadow-cyan-500/20", icon: <Zap size={18}/> },
  obby: { bg: "bg-[#0a050a]", accent: "text-pink-400", border: "border-pink-900/40", glow: "shadow-pink-500/20", icon: <LayoutGrid size={18}/> },
  anime: { bg: "bg-[#05000a]", accent: "text-purple-400", border: "border-purple-900/40", glow: "shadow-purple-500/20", icon: <Wand2 size={18}/> },
  combat: { bg: "bg-zinc-950", accent: "text-white", border: "border-zinc-800", glow: "shadow-white/5", icon: <Swords size={18}/> },
  velocity: { bg: "bg-[#020617]", accent: "text-cyan-400", border: "border-cyan-500/30", glow: "shadow-cyan-500/20", icon: <Car size={18}/> },
  corporate: { bg: "bg-[#020617]", accent: "text-emerald-400", border: "border-emerald-800/30", glow: "shadow-emerald-500/20", icon: <Building2 size={18}/> },
  fantasy: { bg: "bg-slate-950", accent: "text-indigo-400", border: "border-indigo-900/30", glow: "shadow-indigo-500/20", icon: <Wand2 size={18}/> },
  rng: { bg: "bg-[#020617]", accent: "text-lime-400", border: "border-lime-500/20", glow: "shadow-lime-500/20", icon: <Calculator size={18}/> },
  strategy: { bg: "bg-[#020617]", accent: "text-blue-400", border: "border-blue-900/30", glow: "shadow-blue-500/20", icon: <Puzzle size={18}/> },
  arena: { bg: "bg-zinc-950", accent: "text-orange-500", border: "border-orange-900/30", glow: "shadow-orange-500/20", icon: <Swords size={18}/> },
  arts: { bg: "bg-slate-950", accent: "text-fuchsia-400", border: "border-fuchsia-900/30", glow: "shadow-fuchsia-500/20", icon: <Palette size={18}/> },
  chaos: { bg: "bg-black", accent: "text-yellow-400", border: "border-yellow-500/50", glow: "shadow-yellow-500/30", icon: <BrainCircuit size={18}/> },
  space: { bg: "bg-[#020412]", accent: "text-violet-400", border: "border-violet-800/30", glow: "shadow-violet-500/20", icon: <Rocket size={18}/> },
  championship: { bg: "bg-[#010805]", accent: "text-emerald-400", border: "border-emerald-800/30", glow: "shadow-emerald-500/20", icon: <Trophy size={18}/> },
  zen: { bg: "bg-[#020617]", accent: "text-cyan-200", border: "border-cyan-300/10", glow: "shadow-cyan-300/5", icon: <Coffee size={18}/> },
  explorer: { bg: "bg-[#0a0f1d]", accent: "text-amber-500", border: "border-amber-900/20", glow: "shadow-amber-500/20", icon: <Map size={18}/> },
  paranormal: { bg: "bg-[#010301]", accent: "text-emerald-500", border: "border-emerald-900/20", glow: "shadow-emerald-500/40", icon: <Eye size={18}/> },
  future: { bg: "bg-[#020617]", accent: "text-blue-500", border: "border-blue-500/30", glow: "shadow-blue-500/20", icon: <Dna size={18}/> },
};

function Zap(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.71L12 4l2 10.29h6L12 20l-2-10.29H4z"/>
    </svg>
  );
}

// --- FUNÇÃO QUE GERA O LINK DO ROBLOX ---
// Usa a pesquisa do Roblox para garantir que sempre funciona,
// mesmo para jogos com nomes ligeiramente diferentes na plataforma.
function getRobloxLink(gameName: string): string {
  const encoded = encodeURIComponent(gameName);
  return `https://www.roblox.com/pt/discover/?Keyword=${encoded}`;
}

export default function UltimateRoTrends() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [pesquisa, setPesquisa] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const currentCat = useMemo(() =>
    CATEGORIES_DATA.find(c => c.id === activeCategory), [activeCategory]
  );

  const filteredGames = useMemo(() => {
    if (!currentCat) return [];
    return currentCat.games.filter(g =>
      g.toLowerCase().includes(pesquisa.toLowerCase())
    );
  }, [currentCat, pesquisa]);

  if (!mounted) return null;

  const currentTheme = currentCat
    ? THEMES[currentCat.theme as keyof typeof THEMES]
    : THEMES.future;

  return (
    <div className={`min-h-screen transition-all duration-1000 ${currentTheme.bg} text-white selection:bg-blue-500/30`}>

      {/* FX BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      </div>

      <AnimatePresence mode="wait">
        {activeCategory === null ? (

          /* --- MENU PRINCIPAL --- */
          <motion.div
            key="menu"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 max-w-7xl mx-auto px-6 py-20"
          >
            <header className="text-center mb-24">
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="inline-block px-5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-black tracking-[0.4em] mb-8"
              >
                DATABASE v2.26.1500
              </motion.div>
              <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter mb-4 leading-none select-none">
                RO.<span className="text-blue-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.4)]">TRENDS</span>
              </h1>
              <p className="text-slate-500 font-bold tracking-[0.3em] text-xs uppercase opacity-60">Archive of 1,500 Full Experiences</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {CATEGORIES_DATA.map((cat, i) => (
                <motion.button
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="group relative h-40 bg-slate-900/30 backdrop-blur-sm border border-white/5 p-6 text-left overflow-hidden rounded-xl transition-all hover:border-blue-500/40"
                >
                  <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-blue-500 transition-all duration-300" />
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-3xl filter group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">{cat.icon}</span>
                    <span className="text-[10px] font-mono text-slate-600">#{cat.id.toString().padStart(2, '0')}</span>
                  </div>
                  <h2 className="text-lg font-black uppercase italic tracking-tighter group-hover:text-blue-400 transition-colors">{cat.name}</h2>
                  <p className="text-[9px] text-slate-500 mt-1 font-bold uppercase tracking-widest">Explore {cat.games.length} titles</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

        ) : (

          /* --- CATEGORIA ATIVA --- */
          <motion.div
            key="category"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative z-10"
          >
            {/* NAV */}
            <nav className="sticky top-0 z-[60] bg-black/80 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <button
                  onClick={() => { setActiveCategory(null); setPesquisa(""); }}
                  className="flex items-center gap-3 text-[10px] font-black tracking-widest text-slate-400 hover:text-white transition-all group"
                >
                  <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> BACK TO HUB
                </button>

                <div className="relative w-full md:w-96 group">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${currentTheme.accent}`} size={14} />
                  <input
                    autoFocus
                    placeholder={`Search in ${currentCat?.name}...`}
                    className="bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-xs w-full outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-slate-600 font-bold"
                    onChange={(e) => setPesquisa(e.target.value)}
                    value={pesquisa}
                  />
                </div>
              </div>
            </nav>

            <div className="max-w-7xl mx-auto px-6 py-20">
              <header className={`mb-20 border-l-8 pl-10 ${currentTheme.border.replace('border-', 'border-l-')}`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 bg-white/5 rounded-xl ${currentTheme.accent}`}>
                    {currentTheme.icon}
                  </div>
                  <div className="h-px w-12 bg-white/10" />
                  <span className="text-[10px] font-mono text-slate-500 tracking-[0.5em] uppercase italic">
                    Records {currentCat?.startId} - {currentCat!.startId + currentCat!.games.length - 1}
                  </span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none">{currentCat?.name}</h2>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredGames.map((jogo, i) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={jogo}
                      className="group p-8 bg-slate-900/20 border border-white/5 rounded-none hover:bg-white hover:text-black transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-2 text-[8px] font-mono opacity-20 group-hover:opacity-100 transition-opacity">
                        REF_{currentCat!.startId + i}
                      </div>
                      <div className={`w-8 h-1 mb-8 transition-all duration-500 group-hover:w-full ${currentTheme.accent.replace('text-', 'bg-')}`} />
                      <h3 className="text-xl font-black uppercase italic leading-none mb-6">{jogo}</h3>

                      {/* BOTÃO COM LINK REAL DO ROBLOX */}
                      <a
                        href={getRobloxLink(jogo)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="block text-[9px] font-black tracking-[0.3em] uppercase py-2 w-full border border-current text-center opacity-0 group-hover:opacity-100 transition-all hover:bg-black hover:text-white"
                      >
                        PLAY ON ROBLOX ↗
                      </a>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {filteredGames.length === 0 && (
                <div className="py-40 text-center">
                  <p className="text-slate-700 font-black text-4xl uppercase italic opacity-20 tracking-tighter">Zero results in this sector</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="relative z-10 py-16 text-center border-t border-white/5 mt-20">
        <p className="text-[10px] font-mono tracking-[1em] uppercase text-slate-700 italic">Ro.Trends Data Stream Over & Out</p>
      </footer>
    </div>
  );
}