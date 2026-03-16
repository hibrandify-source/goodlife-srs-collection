"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const categories = [
  "All",
  "Breakfast",
  "Salads & Soups",
  "Starters",
  "Sandwiches & Burgers",
  "Pasta",
  "Mains",
  "Natives",
  "Sides",
  "Platters",
  "Desserts",
  "Cocktails",
  "Mocktails",
  "Wine",
  "Kids Menu",
];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  tags?: string[];
}

const menuItems: MenuItem[] = [
  // BREAKFAST
  { name: "Traditional English Breakfast", description: "Your choice of Eggs, Turkey Bacon, Sausage (Chicken or Beef), Baked Beans, Grilled Mushrooms, Grilled Tomato, and Toast Bread", price: "N16,500", category: "Breakfast" },
  { name: "Eggs Benedict", description: "Toasted Homemade English Muffin, Smoked Turkey Ham and Soft Poached Eggs with Signature Hollandaise Sauce and Roasted Potatoes", price: "N11,600", category: "Breakfast" },
  { name: "Eggs Royale", description: "Toasted Homemade English Muffin, Smoked Salmon and Soft Poached Eggs with Signature Hollandaise Sauce and Roasted Potatoes", price: "N12,600", category: "Breakfast" },
  { name: "Fluffy Pancakes Stack", description: "Fluffy Pancakes served with Roasted Pineapple, Strawberry Chunks and Hibiscus Syrup", price: "N12,000", category: "Breakfast" },
  { name: "The Nigerian Breakfast", description: "Plantain or Yam (Boiled or Fried) Served with Either Fish or Egg Sauce", price: "N12,700", category: "Breakfast" },
  { name: "Latus & Chocolate Stuffed French Toast", description: "Stuffed with Latus spread, Chocolate sauce and banana, served with brulee banana, fresh strawberry, grilled bacon, whipped cream and agave syrup", price: "N11,000", category: "Breakfast" },
  { name: "Omelette", description: "Choice of add-ons: Cheddar Cheese (N2,500), Mushroom (N2,000), Vegetable (N2,000)", price: "N4,500", category: "Breakfast" },
  { name: "Berry Smoothie Bowl", description: "Frozen Banana & Berries, Yoghurt, Agave Syrup Topped with Chia Seed, Fresh Banana and Blueberries", price: "N8,500", category: "Breakfast" },
  { name: "Granola & Yoghurt Bowl", description: "Signature SRS Granola on a Bed of Thick Greek Yoghurt Served with a Drizzle of Agave Syrup", price: "N8,000", category: "Breakfast" },

  // SALADS & SOUPS
  { name: "Grilled Salmon & Kale Salad", description: "Grilled salmon on a bed of steamed Kale, Sautéed Onions and Peppers with Honey Mustard Dressing", price: "N28,000", category: "Salads & Soups" },
  { name: "Fattoush", description: "Deep fried Lebanese bread with sumac, romaine lettuce, cucumber, pomegranate, cherry tomato and a zesty sumac dressing", price: "N11,700", category: "Salads & Soups", tags: ["New"] },
  { name: "Salad Nicoise", description: "Steamed potato, green beans, roman lettuce, black olive, cherry tomato, tuna and a mustard dressing", price: "N21,000", category: "Salads & Soups", tags: ["New"] },
  { name: "The Pier Caesar Salad", description: "Lettuce in a Creamy Garlicky Caesar Dressing Topped with Parmesan, Croutons & Jerk Chicken Pieces — a Signature Twist on a Cult Salad Fave", price: "N16,500", category: "Salads & Soups", tags: ["Signature"] },
  { name: "Avocado Salad", description: "Diced Avocado, Cucumber and Cherry Tomatoes with Red Onions and a Lemon Vinaigrette", price: "N11,000", category: "Salads & Soups" },
  { name: "Cashew Cream Cauliflower Soup", description: "Roasted Cauliflower, Garlic Bread and Scotch Bonnet Oil. Ask for this dish to be made Vegan", price: "N12,500", category: "Salads & Soups", tags: ["VG"] },
  { name: "Coconut Chicken Pepper Soup", description: "Moist Chicken Bites and Yam, Fragrant Coconut Pepper Broth", price: "N11,000", category: "Salads & Soups" },

  // STARTERS
  { name: "Honey Glazed Salmon Sliders", description: "Slider buns, Honey glazed salmon, pickled red cabbage and honey mayo dressing", price: "N14,900", category: "Starters" },
  { name: "Stuffed Cabbage Roll", description: "Steamed cabbage stuffed with flavourful homemade minced beef, plum gravy and sweet potato purée", price: "N15,500", category: "Starters", tags: ["New"] },
  { name: "Mushroom Croquettes", description: "Mushroom Croquettes, Smoked Ata Din Din Purée and Crunchy Seaweed", price: "N12,700", category: "Starters", tags: ["VG"] },
  { name: "Spicy Sushi Stack", description: "Layers of Sticky Sushi Rice, Avocado and Cucumber, Shrimp in Spicy Mayo Sauce, Sesame Seed and Crunchy Seaweed", price: "N14,900", category: "Starters" },
  { name: "Peppered Snail", description: "Slow Cooked Snails, Spicy Tomato Sauce and Bell Peppers", price: "N27,500", category: "Starters" },
  { name: "Dynamite Shrimps", description: "Crispy Fried Shrimp Coated in a Spicy Mayonnaise Dressing", price: "N18,700", category: "Starters", tags: ["Popular"] },
  { name: "Dynamite Chicken", description: "Crispy Fried Chicken Coated in a Spicy Mayonnaise Dressing", price: "N17,500", category: "Starters", tags: ["New"] },
  { name: "Duck Roll with Hoisin Sauce", description: "Tender duck breast, rolled in a flavourful pancake, cucumber, spring onions and hoisin sauce", price: "N33,500", category: "Starters", tags: ["New"] },
  { name: "Suya Calamari with Yaji Mayo Dip", description: "Deep Fried Squid in Yaji Batter, Yaji Mayo Dip", price: "N14,500", category: "Starters", tags: ["Signature"] },
  { name: "Chicken Tacos", description: "Pulled Chicken in Five Pepper Sauce, Refreshing Yoghurt Dip and Tomato Salsa", price: "N14,500", category: "Starters" },
  { name: "Goat Meat Tacos", description: "Pulled Goatmeat in Five Pepper Sauce, Refreshing Yoghurt Dip and Tomato Salsa", price: "N16,500", category: "Starters" },
  { name: "Shitto BBQ Chicken Winglets", description: "Chicken winglets glazed in house-made Shitto BBQ sauce", price: "N12,700", category: "Starters" },
  { name: "Nigerian Style Winglets", description: "Chicken Wings in a Homemade Tomato and Chilli Sauce", price: "N14,500", category: "Starters" },
  { name: "Quadruple Platter", description: "Lavosh with Whipped Chilli Butter, Shitto BBQ Winglets, Mozzarella Sticks, Suya Calamari, with Yaji Mayo and Spicy Mayo", price: "N20,000", category: "Starters", tags: ["New", "Sharing"] },

  // SANDWICHES & BURGERS
  { name: "Beef Burger", description: "Beef Patties on Toasted Brioche Bun with Caramelized Onions, Pickles, Cheddar Cheese, Chili Jam, Lettuce and Tomato", price: "N18,500", category: "Sandwiches & Burgers" },
  { name: "Chicken Burger", description: "Crispy Buttermilk Fried Chicken on Toasted Brioche Bun with Lettuce, Pickles & Sriracha Mayo", price: "N14,500", category: "Sandwiches & Burgers" },
  { name: "Suya Chicken Wrap", description: "Grilled Suya Chicken Breast in a Tortilla Wrap with Lettuce, Cheese, Yaji Mayo and Bell Peppers", price: "N19,000", category: "Sandwiches & Burgers" },
  { name: "Pier Harbour Club Sandwich", description: "Chicken Slices, Cheddar cheese, grilled bacon, grilled Ham, crunchy lettuce, tomato, and signature garlic mayonnaise on buttered toasted bread", price: "N19,500", category: "Sandwiches & Burgers", tags: ["Signature"] },
  { name: "Chicken Pizza", description: "Flat Bread, Mozzarella Cheese, Italian Tomato Sauce, Shredded Chicken", price: "N16,500", category: "Sandwiches & Burgers" },
  { name: "Vegetable Pizza", description: "Flat Bread, Mozzarella Cheese, Italian Tomato Sauce, Bell peppers, mushrooms & fresh basil", price: "N13,500", category: "Sandwiches & Burgers", tags: ["VG"] },

  // PASTA
  { name: "Tomato and Basil Sauce", description: "Your Choice of Pasta (Penne or Linguine) Tossed in tomato and basil sauce with Parmesan Cheese", price: "N14,500", category: "Pasta", tags: ["VG"] },
  { name: "Alla Vodka", description: "Your choice of Pasta Cooked in a Creamy Pink Tomato and Vodka Sauce, Topped with Parmesan Cheese", price: "N14,500", category: "Pasta" },
  { name: "Creamy Garlic Mushroom", description: "Your Choice of Pasta Cooked in a Rich Creamy Garlic and Mushroom Sauce, Topped with Chilli Oil and Parmesan Cheese", price: "N16,500", category: "Pasta" },
  { name: "Seafood Pasta", description: "Your choice of Pasta in a Rich Medley of Seafood (Prawns, Calamari and Shrimp) in Tomatoes and Basil Sauce", price: "N34,000", category: "Pasta", tags: ["Popular"] },
  { name: "Gnocchi with Pink Sauce", description: "Delicate potato gnocchi cooked to al dente in a rich pink sauce, a velvety blend of tomato and creamy flavours finished with fresh basil", price: "N22,000", category: "Pasta", tags: ["New"] },

  // MAINS
  { name: "Beef Stroganoff", description: "Tender Beef Stripes Cooked in Mushroom Heavy Sauce Served with Herb Rice", price: "N46,000", category: "Mains" },
  { name: "Mushroom & Locust Bean Risotto", description: "Rich & Creamy Risotto served with eggplant cooked in a chilli butter and chilli oil", price: "N14,500", category: "Mains", tags: ["VG"] },
  { name: "Suya Lamb Chops", description: "Suya Crusted Lambchops, Crispy Roast Potatoes, Cauliflower and White Chocolate Purée, Sautéed Vegetables and a Rich Red Wine Jus", price: "N35,500", category: "Mains", tags: ["Signature"] },
  { name: "Pan Grilled Ribeye Steak", description: "Pan Grilled Seared Ribeye Steak with Herby Butter, Sautéed Vegetables, Beetroot Purée, Mushroom Sauce and a Side of Choice", price: "N49,500", category: "Mains", tags: ["Premium"] },
  { name: "Herb Grilled Duck Breast", description: "Herb grilled duck, butternut squash Purée, crunchy beans, arroz de pota and a rich red wine jus", price: "N58,700", category: "Mains", tags: ["New", "Premium"] },
  { name: "Asian Short Ribs", description: "Slow Cooked Short Ribs, Smoked Carrot Purée, Green Oil, Short Ribs Jus and a Side of Choice", price: "N36,500", category: "Mains" },
  { name: "Surf and Turf Japanese Teppanyaki", description: "Medium Prawns with Cream of Smoked Turkey Bacon Mix, Grilled Rib Eye Steak, Sautéed Vegetables and Asian Inspired Fried Rice. Serves 2", price: "N65,000", category: "Mains", tags: ["Sharing", "Premium"] },
  { name: "Seared Salmon", description: "Crispy Skin Salmon, Pea Purée, Sautéed Vegetables, Lemon and Pineapple Sauce and Side of Choice", price: "N34,500", category: "Mains" },
  { name: "Moqueca Fish Stew", description: "A Rich, Brazilian Fish Stew Cooked with Boneless Red Snapper, Served with Herb Rice", price: "N29,800", category: "Mains", tags: ["New"] },
  { name: "Jerk Chicken with Rice & Peas", description: "Jerk Style Chicken Laps with Caribbean Rice & Peas, Plantain and a Jerk Red Wine Jus", price: "N28,500", category: "Mains" },
  { name: "Grilled BBQ Chicken", description: "Grilled BBQ Chicken Glazed with Smoky BBQ Sauce, over Roasted Potatoes in Chimichurri Sauce. Serves 2", price: "N39,500", category: "Mains", tags: ["New", "Sharing"] },
  { name: "Chicken Kabab", description: "Juicy grilled chicken kebab with creamy hummus, warm flatbread, and crispy French fries", price: "N21,000", category: "Mains", tags: ["New"] },
  { name: "Grilled Prawns", description: "Grilled prawns in 5 pepper sauce, Sautéed vegetables, lemon and pineapple sauce, carrot Purée and any side of choice", price: "N31,000", category: "Mains" },

  // NATIVES
  { name: "Peppered Chicken", description: "Peppered Chicken, Plantain and any Side of Choice", price: "N24,000", category: "Natives" },
  { name: "Peppered Beef", description: "Peppered Beef, Plantain and any Side of Choice", price: "N23,500", category: "Natives" },
  { name: "Peppered Gizzard", description: "Peppered Gizzard, Plantain and any Side of Choice", price: "N25,000", category: "Natives" },

  // SIDES
  { name: "Smoke Wood Jollof Rice", description: "Signature smoky jollof rice", price: "N9,000", category: "Sides" },
  { name: "Fried Rice", description: "Classic fried rice", price: "N7,000", category: "Sides" },
  { name: "Herby Mashed Potato", description: "Mashed potatoes with fresh herbs", price: "N7,000", category: "Sides" },
  { name: "Creamy Mashed Potato", description: "Rich creamy mashed potato", price: "N8,500", category: "Sides" },
  { name: "French Fries", description: "Crispy golden fries", price: "N6,500", category: "Sides" },
  { name: "Fried Plantain", description: "Sweet fried plantain", price: "N6,500", category: "Sides" },
  { name: "Sautéed Vegetables", description: "Seasonal sautéed vegetables", price: "N6,500", category: "Sides" },
  { name: "Sautéed Spinach", description: "Fresh sautéed spinach", price: "N6,000", category: "Sides" },
  { name: "House Special Rice", description: "Chef's special rice preparation", price: "N10,000", category: "Sides" },

  // PLATTERS
  { name: "Traditional Cheese Platter", description: "Fine Cut Mozzarella, Manchego Cheese, Caviar, Lavosh, Brie Cheese, Cured Red Apple, Walnuts, Grapes and Orange Jam", price: "N32,000", category: "Platters" },
  { name: "Meat Board", description: "Peppered Gizzard, Shitto BBQ Sauce, Peppered Snail, Peppered Beef with Fried Plantain, Yam Fries and French Fries", price: "N70,000", category: "Platters", tags: ["New", "Sharing"] },
  { name: "Seafood Platter", description: "Spicy prawns, yaji calamari, grilled croaker fish served with French fries, jollof rice and plantain", price: "N75,000", category: "Platters", tags: ["New", "Sharing"] },

  // DESSERTS
  { name: "Plantain Crumble", description: "Plantain Crumble and Mango Sorbet", price: "N11,000", category: "Desserts" },
  { name: "Malt Cheese Cake", description: "Malt Cheese Cake with Chin-Chin Base, Macarons and Tuile", price: "N11,500", category: "Desserts" },
  { name: "Orange Brownie with Vanilla Ice Cream", description: "Orange Brownie, Vanilla Ice Cream, Chocolate Sauce, Cherry, Shortbread and White Chocolate Soil", price: "N11,500", category: "Desserts" },
  { name: "Sticky Toffee Pudding", description: "Moist Sticky Toffee Pudding, Rich Vanilla Custard and Vanilla Ice Cream", price: "N11,500", category: "Desserts" },
  { name: "Tiramisu", description: "Dusting of Cocoa Powder and Dark Chocolate Shavings, Dark Chocolate Soil, Strawberry and Crispy Waffle Rolls", price: "N11,500", category: "Desserts", tags: ["Popular"] },
  { name: "Mango Tres Leches", description: "Sponge Cake soaked in Mango syrup, with whipped cream, shortbread and white chocolate soil, topped with blueberries and grapes", price: "N10,500", category: "Desserts" },

  // COCKTAILS
  { name: "Mojito", description: "Classic, Strawberry, Passion Fruit, or Peach — White Rum, Demerara Sugar, Fresh Lime, Soda Water, and Mint", price: "N13,000", category: "Cocktails" },
  { name: "The Goodlife", description: "Gin, Coconut Rum, Lemon Juice, Simple Syrup, Blueberry/Strawberry/Kiwi Basil", price: "N13,000", category: "Cocktails", tags: ["Signature"] },
  { name: "Quiet Storm", description: "Whiskey, Martini Rosso, Fresh Lemon Juice, Ginger and Beer", price: "N13,000", category: "Cocktails" },
  { name: "Long Island", description: "Vodka, Tequila, Light Rum, Triple Sec, Gin, and Coca Cola", price: "N13,000", category: "Cocktails", tags: ["Popular"] },
  { name: "Chocolate Martini", description: "Vodka, Espresso, Kahlua, Baileys, and Chocolate Shaving", price: "N13,000", category: "Cocktails" },
  { name: "Goodlife Breeze", description: "Watermelon, Vodka, Lemon Juice, and Watermelon Syrup", price: "N13,000", category: "Cocktails" },
  { name: "High Life", description: "Pineapple, Passion Fruit Syrup, Lemon Juice, Whisky, Malibu, and Prosecco", price: "N13,000", category: "Cocktails" },
  { name: "Cosmopolitan", description: "Vodka, Cointreau, Grey Goose, Lemon Juice, and Cranberry Juice", price: "N13,000", category: "Cocktails" },
  { name: "Midnight Sky", description: "Whiskey, Sour Mix, Grenadine, and Blue Curaçao", price: "N13,000", category: "Cocktails" },
  { name: "Pedro Sour", description: "Pedro Ogogoro, Fresh Lemon Juice, Demerara Sugar, and Cherry", price: "N13,000", category: "Cocktails" },
  { name: "Sangria", description: "A Glass (Red, Rosé, White) N13,000 · A Jug N39,500 · Bar Special N13,500", price: "N13,000", category: "Cocktails" },

  // MOCKTAILS
  { name: "Sunburst", description: "Fresh Orange Juice, Tonic Water, Grenadine Syrup, and Rosemary", price: "N8,500", category: "Mocktails" },
  { name: "Watermelon Nojito", description: "Watermelon, Mint, Lime, Soda, Ginger Ale, and Demerara Sugar", price: "N8,500", category: "Mocktails" },
  { name: "Wine-Free Sangria", description: "Apple Juice, Cranberry Juice, Strawberry, Ginger Ale and Passion Fruit", price: "N8,500", category: "Mocktails" },
  { name: "Frozen Apple Margarita", description: "Apple Juice, Sweet & Sour Mix, and Green Apple", price: "N8,500", category: "Mocktails" },
  { name: "Seattle Chapman", description: "A Glass N8,500 · A Jug N16,500", price: "N8,500", category: "Mocktails", tags: ["Signature"] },

  // WINE
  { name: "House Wine by the Glass", description: "Berol Macabeo, Gran Castelflorite Semi Sweet White or Red, Berol Merlot — all from Spain", price: "N14,000", category: "Wine" },
  { name: "Berol Semi Sweet Red", description: "Spain", price: "N50,000", category: "Wine" },
  { name: "Vendimia Seleccionada", description: "Spain", price: "N97,000", category: "Wine" },
  { name: "Grand Seleccion Petit Verdot", description: "Spain", price: "N360,000", category: "Wine", tags: ["Premium"] },
  { name: "Chateau Minuty 281", description: "France", price: "N340,000", category: "Wine", tags: ["Premium"] },
  { name: "Villa Sparina Gavi", description: "Italy", price: "N215,000", category: "Wine" },
  { name: "Chanson Chassagne Montrachet", description: "France", price: "N350,000", category: "Wine", tags: ["Premium"] },
  { name: "Martini Prosecco", description: "Sparkling Wine", price: "N70,000", category: "Wine" },

  // KIDS MENU
  { name: "Chicken Nuggets", description: "Juicy chicken nuggets served with spicy mayo dressing", price: "N6,500", category: "Kids Menu" },
  { name: "Fish and Chips", description: "Crispy fish fingers served with tartar sauce and French fries", price: "N8,000", category: "Kids Menu" },
  { name: "Hotdog and Chips", description: "Classic hotdog with French fries", price: "N6,500", category: "Kids Menu" },
  { name: "Mini Beef Burger", description: "Minced Beef Patty, Cheddar Cheese, Mustard Mayonnaise and Chili Jam on a Brioche Bun with French Fries", price: "N8,000", category: "Kids Menu" },
  { name: "Kids Chicken Pizza", description: "Flat Bread, Mozzarella Cheese, Italian Tomato Sauce, Shredded Chicken", price: "N15,000", category: "Kids Menu" },
  { name: "Kids Vegetable Pizza", description: "Flat Bread, Mozzarella Cheese, Italian Tomato Sauce, Bell peppers, mushrooms & fresh basil", price: "N12,000", category: "Kids Menu" },
];

const tagColors: Record<string, string> = {
  Signature: "bg-[#C8A97E] text-[#0A0A0A]",
  Popular: "bg-white/10 text-white",
  Premium: "bg-[#C8A97E] text-[#0A0A0A]",
  New: "bg-green-900/50 text-green-400",
  Sharing: "bg-white/10 text-white",
  VG: "bg-green-900/50 text-green-400",
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/60 to-[#0A0A0A]" />
        </div>
        <div className="relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="section-label mb-4">
            The Good Life Restaurant
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl text-white"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-xs mt-4"
            style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            All prices inclusive of VAT 7.5% · Lagos Consumption Tax 5% · Service Charge 10%
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 md:top-24 z-30 backdrop-blur-md border-b" style={{ backgroundColor: "rgba(10,10,10,0.95)", borderColor: "#2A2A2A" }}>
        <div className="container-custom">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="whitespace-nowrap px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-300 flex-shrink-0"
                style={{
                  fontFamily: "var(--font-inter), system-ui, sans-serif",
                  backgroundColor: activeCategory === cat ? "#C8A97E" : "transparent",
                  color: activeCategory === cat ? "#0A0A0A" : "rgba(255,255,255,0.5)",
                  border: activeCategory === cat ? "none" : "1px solid #2A2A2A",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding bg-[#0A0A0A]">
        <div className="container-custom">
          {activeCategory === "All" ? (
            categories
              .filter((c) => c !== "All")
              .map((category) => {
                const items = menuItems.filter((item) => item.category === category);
                if (items.length === 0) return null;
                return (
                  <div key={category} className="mb-20 last:mb-0">
                    <ScrollReveal>
                      <div className="flex items-center gap-4 mb-10">
                        <h2 className="text-3xl md:text-4xl text-white whitespace-nowrap" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                          {category}
                        </h2>
                        <div className="h-[1px] flex-1" style={{ backgroundColor: "#2A2A2A" }} />
                        <span className="text-sm" style={{ color: "rgba(200,169,126,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                          {items.length}
                        </span>
                      </div>
                    </ScrollReveal>
                    <div className="grid md:grid-cols-2 gap-4">
                      {items.map((item, i) => (
                        <MenuItemCard key={`${item.name}-${i}`} item={item} index={i} />
                      ))}
                    </div>
                  </div>
                );
              })
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-4"
              >
                {filtered.map((item, i) => (
                  <MenuItemCard key={`${item.name}-${i}`} item={item} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20" style={{ backgroundColor: "#141414" }}>
        <div className="container-custom text-center">
          <ScrollReveal>
            <p className="text-lg mb-6" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
              Ready to experience these flavours?
            </p>
            <Link href="/reservations" className="btn-primary">
              Reserve Your Table
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <ScrollReveal delay={Math.min(index * 0.03, 0.3)}>
      <div
        className="group flex gap-5 p-5 border transition-all duration-500 cursor-pointer hover:border-[#C8A97E]/30"
        style={{ backgroundColor: "rgba(20,20,20,0.5)", borderColor: "#2A2A2A" }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3
              className="text-base text-white group-hover:text-[#C8A97E] transition-colors duration-300"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              {item.name}
            </h3>
            <span className="text-[#C8A97E] text-base flex-shrink-0" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              {item.price}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-3 line-clamp-2" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
            {item.description}
          </p>
          {item.tags && (
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-[10px] tracking-wider uppercase px-2 py-0.5 ${tagColors[tag] || "bg-white/10 text-white/60"}`}
                  style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}